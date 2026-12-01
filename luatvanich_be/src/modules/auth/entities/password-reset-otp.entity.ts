import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('password_reset_otps')
export class PasswordResetOtp extends BaseEntity {
  @Column({ name: 'user_id', type: 'uuid' })
  @Index('idx_password_reset_otps_user_id')
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ length: 255 })
  @Index('idx_password_reset_otps_email')
  email: string;

  @Column({ name: 'otp_hash', length: 128 })
  otpHash: string;

  @Column({ name: 'expires_at', type: 'timestamptz' })
  expiresAt: Date;

  @Column({ type: 'int', default: 0 })
  attempts: number;

  @Column({ name: 'is_used', default: false })
  isUsed: boolean;
}
