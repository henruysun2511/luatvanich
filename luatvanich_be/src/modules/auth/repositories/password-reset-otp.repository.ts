import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PasswordResetOtp } from '../entities/password-reset-otp.entity';

@Injectable()
export class PasswordResetOtpRepository {
  constructor(
    @InjectRepository(PasswordResetOtp)
    private readonly repo: Repository<PasswordResetOtp>,
  ) {}

  create(data: Partial<PasswordResetOtp>): PasswordResetOtp {
    return this.repo.create(data);
  }

  async save(entity: PasswordResetOtp): Promise<PasswordResetOtp> {
    return this.repo.save(entity);
  }

  async findLatestActiveByEmail(email: string): Promise<PasswordResetOtp | null> {
    return this.repo.findOne({
      where: { email, isUsed: false },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async invalidateAllByUser(userId: string): Promise<void> {
    await this.repo.update({ userId, isUsed: false }, { isUsed: true });
  }
}
