import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { AuthenticatedUserResponseDto } from './dto/authenticated-user.response.dto';
import { AuthTokenResponseDto } from './dto/auth-token.response.dto';
import { GoogleLoginRequestDto } from './dto/google-login.request.dto';
import { LoginRequestDto } from './dto/login.request.dto';
import { OtpLoginRequestDto } from './dto/otp-login.request.dto';
import { RegisterRequestDto } from './dto/register.request.dto';
import { JwtPayload } from './types/jwt-payload';

const PASSWORD_SALT_ROUNDS = 12;
const MOCK_OTP_CODE = '123456';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async register(dto: RegisterRequestDto): Promise<AuthTokenResponseDto> {
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (existingUser) {
      throw new BadRequestException('Email is already registered.');
    }

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: await hash(dto.password, PASSWORD_SALT_ROUNDS),
        avatar: dto.avatar,
      },
    });

    return this.signToken(user.id);
  }

  async login(dto: LoginRequestDto): Promise<AuthTokenResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (!user?.password) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    const isPasswordValid = await compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    return this.signToken(user.id);
  }

  async loginWithGoogle(dto: GoogleLoginRequestDto): Promise<AuthTokenResponseDto> {
    const user = await this.prisma.user.upsert({
      where: {
        googleId: dto.googleId,
      },
      create: {
        googleId: dto.googleId,
        email: dto.email,
        avatar: dto.avatar,
      },
      update: {
        email: dto.email,
        avatar: dto.avatar,
      },
    });

    return this.signToken(user.id);
  }

  async loginWithOtp(dto: OtpLoginRequestDto): Promise<AuthTokenResponseDto> {
    if (dto.otpCode !== MOCK_OTP_CODE) {
      throw new UnauthorizedException('Invalid OTP code.');
    }

    const user = await this.prisma.user.upsert({
      where: {
        phoneNumber: dto.phoneNumber,
      },
      create: {
        phoneNumber: dto.phoneNumber,
      },
      update: {},
    });

    return this.signToken(user.id);
  }

  async getAuthenticatedUser(userId: string): Promise<AuthenticatedUserResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Authenticated user no longer exists.');
    }

    return {
      id: user.id,
      email: user.email,
      phoneNumber: user.phoneNumber,
      googleId: user.googleId,
      avatar: user.avatar,
    };
  }

  async signToken(userId: string): Promise<AuthTokenResponseDto> {
    const payload: JwtPayload = {
      sub: userId,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
