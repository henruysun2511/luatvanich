import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfig } from '../../config/app.config';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { PermissionsGuard } from './guards/permissions.guard';
import { RefreshToken } from './entities/refresh-token.entity';
import { PasswordResetOtp } from './entities/password-reset-otp.entity';
import { RefreshTokenRepository } from './repositories/refresh-token.repository';
import { PasswordResetOtpRepository } from './repositories/password-reset-otp.repository';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: AppConfig.JWT_SECRET,
        signOptions: { expiresIn: AppConfig.JWT_ACCESS_EXPIRES },
      }),
    }),
    TypeOrmModule.forFeature([RefreshToken, PasswordResetOtp]),
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    RefreshTokenRepository,
    PasswordResetOtpRepository,
    JwtStrategy,
    JwtAuthGuard,
    PermissionsGuard,
  ],
  exports: [AuthService, JwtAuthGuard, PermissionsGuard, JwtModule],
})
export class AuthModule {}
