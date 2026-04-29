import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserProfileResponseDto } from './dto/user-profile.response.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getCurrentUser(userId: string): Promise<UserProfileResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    return {
      id: user.id,
      email: user.email,
      phoneNumber: user.phoneNumber,
      googleId: user.googleId,
      avatar: user.avatar,
      cashbackBalance: user.walletBalance.toNumber(),
      totalCashback: user.totalCashback.toNumber(),
    };
  }
}
