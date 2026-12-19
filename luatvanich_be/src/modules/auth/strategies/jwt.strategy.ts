import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserRepository } from '../../users/repositories/user.repository';
import { AppConfig } from '../../../config/app.config';

export interface JwtPayload {
  sub: string;      // userId
  email: string;
  username?: string;
  fullName?: string;
  role: string;
  permissions: string[];
  iat?: number;
  exp?: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly users: UserRepository) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: AppConfig.JWT_SECRET,
    });
  }

  async validate(payload: JwtPayload) {
    if (!payload.sub) throw new UnauthorizedException('Token không hợp lệ');
    const user = await this.users.findById(payload.sub);
    if (!user?.isActive || !user.role) throw new UnauthorizedException('Tài khoản không hoạt động');
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      role: user.role.code,
      permissions: user.role.permissions || [],
    };
  }
}
