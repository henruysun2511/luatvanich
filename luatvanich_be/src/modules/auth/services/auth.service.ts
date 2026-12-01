import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { createHash, randomInt } from 'crypto';
import { UserRepository } from '../../users/repositories/user.repository';
import { RefreshTokenRepository } from '../repositories/refresh-token.repository';
import { PasswordResetOtpRepository } from '../repositories/password-reset-otp.repository';
import { MailerService } from '../../../infrastructures/mailer/mailer.service';
import { LoginDto } from '../dto/request/login.dto';
import { ChangePasswordDto } from '../dto/request/change-password.dto';
import { UpdateProfileDto } from '../dto/request/update-profile.dto';
import { ForgotPasswordDto } from '../dto/request/forgot-password.dto';
import { VerifyResetOtpDto } from '../dto/request/verify-reset-otp.dto';
import { ResetPasswordDto } from '../dto/request/reset-password.dto';
import { UserResponseDto } from '../../users/dto/response/user.dto';
import { AppConfig } from '../../../config/app.config';
import { User } from '../../users/entities/user.entity';
import {
  InvalidCredentialsException,
  AccountInactiveException,
  RefreshTokenExpiredException,
  InvalidCurrentPasswordException,
  InvalidOtpException,
  OtpExpiredException,
  OtpTooManyAttemptsException,
  OtpRateLimitedException,
  EmailNotFoundException,
  EmailSendFailedException,
} from '../exceptions/auth.exception';
import {
  UserNotFoundException,
  UserAlreadyExistsException,
  UsernameAlreadyExistsException,
} from '../../users/exceptions/user.exception';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly refreshTokenRepo: RefreshTokenRepository,
    private readonly passwordResetOtpRepo: PasswordResetOtpRepository,
    private readonly mailerService: MailerService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto, userAgent?: string, ipAddress?: string) {
    const identifier = (dto.username || dto.email)?.trim();
    if (!identifier) {
      throw new InvalidCredentialsException('Vui lòng nhập tên đăng nhập hoặc email');
    }

    // BR1: Tìm user theo username hoặc email
    const user = await this.userRepo.findByUsernameOrEmail(identifier);
    if (!user) throw new InvalidCredentialsException();

    // BR2: Kiểm tra tài khoản có hoạt động không
    if (!user.isActive) throw new AccountInactiveException();

    // BR3: Kiểm tra password
    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) throw new InvalidCredentialsException();

    // Tạo token pair
    const { accessToken, refreshToken } = await this.generateTokenPair(user, userAgent, ipAddress);

    return {
      accessToken,
      refreshToken,
      user: this.formatUserResponse(user),
    };
  }

  async refresh(rawToken: string) {
    const tokenHash = this.hashToken(rawToken);
    const stored = await this.refreshTokenRepo.findByTokenHash(tokenHash);

    if (!stored || stored.expiresAt < new Date()) {
      throw new RefreshTokenExpiredException('Phiên đăng nhập đã hết hạn');
    }

    // Grace period: Nếu token vừa bị thu hồi trong vòng 30 giây (do F5 nhanh, React StrictMode hoặc request đồng thời)
    if (stored.isRevoked) {
      const gracePeriodMs = 30 * 1000;
      const revokedRecently =
        stored.updatedAt && (Date.now() - new Date(stored.updatedAt).getTime() < gracePeriodMs);
      if (revokedRecently) {
        const { accessToken, refreshToken } = await this.generateTokenPair(stored.user);
        return {
          accessToken,
          refreshToken,
          user: this.formatUserResponse(stored.user),
        };
      }
      throw new RefreshTokenExpiredException('Phiên đăng nhập không hợp lệ');
    }

    // Xoay vòng token: thu hồi token cũ, cấp token mới
    stored.isRevoked = true;
    await this.refreshTokenRepo.save(stored);

    const { accessToken, refreshToken } = await this.generateTokenPair(stored.user);
    return {
      accessToken,
      refreshToken,
      user: this.formatUserResponse(stored.user),
    };
  }

  async logout(userId: string, tokenHash?: string) {
    if (tokenHash) {
      await this.refreshTokenRepo.revokeToken(tokenHash);
    } else {
      await this.refreshTokenRepo.revokeAllUserTokens(userId);
    }
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.userRepo.findById(userId);
    if (!user) throw new UserNotFoundException(userId);

    // 1. Kiểm tra mật khẩu hiện tại
    const isMatch = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!isMatch) throw new InvalidCurrentPasswordException();

    // 2. Hash mật khẩu mới và lưu
    user.passwordHash = await bcrypt.hash(dto.newPassword, 12);
    await this.userRepo.save(user);

    // 3. Thu hồi toàn bộ refresh token cũ của user để bắt buộc đăng nhập lại
    await this.refreshTokenRepo.revokeAllUserTokens(userId);
  }

  async getProfile(userId: string): Promise<UserResponseDto> {
    const user = await this.userRepo.findById(userId);
    if (!user) throw new UserNotFoundException(userId);
    return UserResponseDto.fromEntity(user);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<UserResponseDto> {
    const user = await this.userRepo.findById(userId);
    if (!user) throw new UserNotFoundException(userId);

    // 1. Kiểm tra email nếu có thay đổi
    if (dto.email && dto.email.trim().toLowerCase() !== user.email) {
      const cleanEmail = dto.email.trim().toLowerCase();
      const exist = await this.userRepo.findByEmail(cleanEmail);
      if (exist && exist.id !== userId) {
        throw new UserAlreadyExistsException(cleanEmail);
      }
      user.email = cleanEmail;
    }

    // 2. Kiểm tra username nếu có thay đổi
    if (dto.username && dto.username.trim().toLowerCase() !== user.username) {
      const cleanUsername = dto.username.trim().toLowerCase();
      const exist = await this.userRepo.findByUsername(cleanUsername);
      if (exist && exist.id !== userId) {
        throw new UsernameAlreadyExistsException(cleanUsername);
      }
      user.username = cleanUsername;
    }

    // 3. Cập nhật các trường thông tin khác
    if (dto.fullName !== undefined) {
      user.fullName = dto.fullName.trim();
    }
    if (dto.phoneNumber !== undefined) {
      user.phoneNumber = dto.phoneNumber?.trim() || undefined;
    }
    if (dto.avatarUrl !== undefined) {
      user.avatarUrl = dto.avatarUrl?.trim() || undefined;
    }

    const saved = await this.userRepo.save(user);
    return UserResponseDto.fromEntity(saved);
  }

  /**
   * Bước 1 Quên mật khẩu: Sinh mã OTP 6 số (hiệu lực 10 phút) và gửi qua Gmail/SMTP
   */
  async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
    const cleanEmail = dto.email.trim().toLowerCase();
    const user = await this.userRepo.findByEmail(cleanEmail);

    if (!user) {
      throw new EmailNotFoundException(cleanEmail);
    }

    if (!user.isActive) {
      throw new AccountInactiveException();
    }

    const latest = await this.passwordResetOtpRepo.findLatestActiveByEmail(cleanEmail);
    if (latest) {
      const elapsedSec = Math.floor((Date.now() - new Date(latest.createdAt).getTime()) / 1000);
      if (elapsedSec < 60) {
        throw new OtpRateLimitedException(60 - elapsedSec);
      }
    }

    await this.passwordResetOtpRepo.invalidateAllByUser(user.id);

    const otp = randomInt(100000, 999999).toString();
    const otpHash = this.hashToken(`${cleanEmail}:${otp}`);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 phút

    const otpEntity = this.passwordResetOtpRepo.create({
      userId: user.id,
      email: cleanEmail,
      otpHash,
      expiresAt,
      attempts: 0,
      isUsed: false,
    });
    await this.passwordResetOtpRepo.save(otpEntity);

    const html = this.buildResetOtpEmailHtml(user.fullName || user.username, otp);
    const sent = await this.mailerService.send({
      to: cleanEmail,
      subject: '[LUẬT VẠN ÍCH] Mã OTP khôi phục mật khẩu quản trị',
      html,
      text: `Mã OTP khôi phục mật khẩu của bạn là: ${otp}. Mã có hiệu lực trong 10 phút.`,
    });

    if (!sent) {
      otpEntity.isUsed = true;
      await this.passwordResetOtpRepo.save(otpEntity);
      throw new EmailSendFailedException();
    }
  }

  /**
   * Bước 2 Quên mật khẩu: Kiểm tra mã OTP hợp lệ trước khi cho nhập mật khẩu mới
   */
  async verifyResetOtp(dto: VerifyResetOtpDto): Promise<{ valid: boolean }> {
    await this.validateOtpRecord(dto.email, dto.otp);
    return { valid: true };
  }

  /**
   * Bước 3 Quên mật khẩu: Xác thực lại OTP, đặt mật khẩu mới và thu hồi toàn bộ phiên cũ
   */
  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    const record = await this.validateOtpRecord(dto.email, dto.otp);

    const user = record.user || (await this.userRepo.findById(record.userId));
    if (!user) throw new UserNotFoundException(record.userId);
    if (!user.isActive) throw new AccountInactiveException();

    user.passwordHash = await bcrypt.hash(dto.newPassword, 12);
    await this.userRepo.save(user);

    record.isUsed = true;
    await this.passwordResetOtpRepo.save(record);

    await this.refreshTokenRepo.revokeAllUserTokens(user.id);
  }

  private async validateOtpRecord(email: string, otp: string) {
    const cleanEmail = email.trim().toLowerCase();
    const record = await this.passwordResetOtpRepo.findLatestActiveByEmail(cleanEmail);

    if (!record) {
      throw new InvalidOtpException('Mã OTP không tồn tại hoặc đã được sử dụng');
    }

    if (record.expiresAt < new Date()) {
      record.isUsed = true;
      await this.passwordResetOtpRepo.save(record);
      throw new OtpExpiredException();
    }

    if (record.attempts >= 5) {
      record.isUsed = true;
      await this.passwordResetOtpRepo.save(record);
      throw new OtpTooManyAttemptsException();
    }

    const expectedHash = this.hashToken(`${cleanEmail}:${otp.trim()}`);
    if (record.otpHash !== expectedHash) {
      record.attempts += 1;
      if (record.attempts >= 5) {
        record.isUsed = true;
      }
      await this.passwordResetOtpRepo.save(record);
      if (record.attempts >= 5) {
        throw new OtpTooManyAttemptsException();
      }
      throw new InvalidOtpException(
        `Mã OTP không chính xác (còn ${5 - record.attempts} lần thử)`,
      );
    }

    return record;
  }

  private buildResetOtpEmailHtml(fullName: string, otp: string): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e5dcc5; background: #ffffff;">
        <div style="background: #071530; padding: 20px 24px; border-bottom: 3px solid #c29a45;">
          <h2 style="margin: 0; color: #e8cf8a; font-size: 18px; letter-spacing: 1px;">LUẬT VẠN ÍCH • 万益律师事务所</h2>
          <p style="margin: 4px 0 0; color: #b6c0d6; font-size: 12px;">Hệ thống Quản trị Nội dung (CMS Admin)</p>
        </div>
        <div style="padding: 24px; color: #1f2937; font-size: 14px; line-height: 1.6;">
          <p>Xin chào <strong>${fullName}</strong>,</p>
          <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản quản trị của bạn. Vui lòng sử dụng mã OTP bên dưới:</p>
          <div style="margin: 20px 0; padding: 16px; background: #fbf9f4; border: 1px dashed #c29a45; text-align: center;">
            <span style="font-size: 28px; font-weight: 700; letter-spacing: 8px; color: #071530;">${otp}</span>
          </div>
          <p style="font-size: 13px; color: #4b5563;">Mã OTP có hiệu lực trong <strong>10 phút</strong> và chỉ sử dụng được một lần. Nếu bạn không yêu cầu thao tác này, vui lòng bỏ qua email.</p>
        </div>
      </div>
    `;
  }

  private async generateTokenPair(user: User, userAgent?: string, ipAddress?: string) {
    const permissions = (user.role as any)?.permissions ?? [];

    const payload = {
      sub: user.id,
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      role: (user.role as any)?.code ?? 'editor',
      permissions,
      avatarUrl: user.avatarUrl,
    };

    const accessToken = this.jwtService.sign(payload);

    // Refresh token: random + lưu hash
    const rawRefresh = this.jwtService.sign(
      { sub: user.id, type: 'refresh' },
      { expiresIn: AppConfig.JWT_REFRESH_EXPIRES, secret: AppConfig.JWT_SECRET + '_refresh' },
    );
    const tokenHash = this.hashToken(rawRefresh);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7d

    await this.refreshTokenRepo.saveToken(user.id, tokenHash, expiresAt, userAgent, ipAddress);

    return { accessToken, refreshToken: rawRefresh };
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private formatUserResponse(user: User): UserResponseDto {
    return UserResponseDto.fromEntity(user);
  }
}
