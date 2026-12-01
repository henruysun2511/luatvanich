import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../../common/errors/app.error';
import { AUTH_ERROR_CODE } from '../constants/auth.constant';

export class InvalidCredentialsException extends AppError {
  constructor(message = 'Email hoặc mật khẩu không đúng') {
    super({
      code: AUTH_ERROR_CODE.INVALID_CREDENTIALS,
      message,
      statusCode: HttpStatus.UNAUTHORIZED,
    });
  }
}

export class InvalidTokenException extends AppError {
  constructor(message = 'Token không hợp lệ hoặc đã bị thu hồi') {
    super({
      code: AUTH_ERROR_CODE.INVALID_TOKEN,
      message,
      statusCode: HttpStatus.UNAUTHORIZED,
    });
  }
}

export class AccountInactiveException extends AppError {
  constructor() {
    super({
      code: AUTH_ERROR_CODE.ACCOUNT_INACTIVE,
      message: 'Tài khoản của bạn đã bị khóa hoặc chưa được kích hoạt',
      statusCode: HttpStatus.FORBIDDEN,
    });
  }
}

export class RefreshTokenExpiredException extends AppError {
  constructor(message = 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại') {
    super({
      code: AUTH_ERROR_CODE.REFRESH_TOKEN_EXPIRED,
      message,
      statusCode: HttpStatus.UNAUTHORIZED,
    });
  }
}

export class InvalidCurrentPasswordException extends AppError {
  constructor() {
    super({
      code: AUTH_ERROR_CODE.INVALID_CURRENT_PASSWORD,
      message: 'Mật khẩu hiện tại không chính xác',
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }
}

export class InvalidOtpException extends AppError {
  constructor(message = 'Mã OTP không chính xác') {
    super({
      code: AUTH_ERROR_CODE.OTP_INVALID,
      message,
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }
}

export class OtpExpiredException extends AppError {
  constructor() {
    super({
      code: AUTH_ERROR_CODE.OTP_EXPIRED,
      message: 'Mã OTP đã hết hạn. Vui lòng yêu cầu mã mới.',
      statusCode: HttpStatus.BAD_REQUEST,
    });
  }
}

export class OtpTooManyAttemptsException extends AppError {
  constructor() {
    super({
      code: AUTH_ERROR_CODE.OTP_TOO_MANY_ATTEMPTS,
      message: 'Bạn đã nhập sai mã OTP quá số lần cho phép. Vui lòng yêu cầu mã mới.',
      statusCode: HttpStatus.TOO_MANY_REQUESTS,
    });
  }
}

export class OtpRateLimitedException extends AppError {
  constructor(secondsLeft = 60) {
    super({
      code: AUTH_ERROR_CODE.OTP_RATE_LIMITED,
      message: `Vui lòng đợi ${secondsLeft} giây trước khi yêu cầu gửi lại mã OTP.`,
      statusCode: HttpStatus.TOO_MANY_REQUESTS,
    });
  }
}

export class EmailNotFoundException extends AppError {
  constructor(email: string) {
    super({
      code: AUTH_ERROR_CODE.EMAIL_NOT_FOUND,
      message: `Email "${email}" không tồn tại trong hệ thống`,
      statusCode: HttpStatus.NOT_FOUND,
    });
  }
}

export class EmailSendFailedException extends AppError {
  constructor() {
    super({
      code: AUTH_ERROR_CODE.EMAIL_SEND_FAILED,
      message: 'Không thể gửi email OTP lúc này. Vui lòng kiểm tra cấu hình SMTP hoặc thử lại sau.',
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    });
  }
}
