import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthenticatedUserResponseDto } from './dto/authenticated-user.response.dto';
import { AuthTokenResponseDto } from './dto/auth-token.response.dto';
import { GoogleLoginRequestDto } from './dto/google-login.request.dto';
import { LoginRequestDto } from './dto/login.request.dto';
import { OtpLoginRequestDto } from './dto/otp-login.request.dto';
import { RegisterRequestDto } from './dto/register.request.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AuthenticatedRequest } from './types/authenticated-request';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterRequestDto): Promise<AuthTokenResponseDto> {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginRequestDto): Promise<AuthTokenResponseDto> {
    return this.authService.login(dto);
  }

  @Post('google/mock')
  loginWithGoogle(@Body() dto: GoogleLoginRequestDto): Promise<AuthTokenResponseDto> {
    return this.authService.loginWithGoogle(dto);
  }

  @Post('otp/mock')
  loginWithOtp(@Body() dto: OtpLoginRequestDto): Promise<AuthTokenResponseDto> {
    return this.authService.loginWithOtp(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getAuthenticatedUser(@Req() request: AuthenticatedRequest): Promise<AuthenticatedUserResponseDto> {
    return this.authService.getAuthenticatedUser(request.user.userId);
  }
}
