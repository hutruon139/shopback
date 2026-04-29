import { BadRequestException, Injectable } from '@nestjs/common';
import type { Platform } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AffiliateLinkResponseDto } from './dto/affiliate-link.response.dto';

type SupportedPlatform = Extract<Platform, 'SHOPEE' | 'LAZADA' | 'TIKTOK_SHOP'>;

const MARKETPLACE_PATTERNS: Array<{
  platform: SupportedPlatform;
  pattern: RegExp;
}> = [
  {
    platform: 'SHOPEE',
    pattern: /^https:\/\/(?:[\w-]+\.)?shopee\.vn\/.+/i,
  },
  {
    platform: 'LAZADA',
    pattern: /^https:\/\/(?:[\w-]+\.)?lazada\.vn\/.+/i,
  },
  {
    platform: 'TIKTOK_SHOP',
    pattern: /^https:\/\/(?:[\w-]+\.)?tiktok\.com\/.+/i,
  },
];

@Injectable()
export class AffiliateService {
  constructor(private readonly prisma: PrismaService) {}

  async generateLink(originalUrl: string, userId: string): Promise<AffiliateLinkResponseDto> {
    const platform = this.detectPlatform(originalUrl);

    if (!platform) {
      throw new BadRequestException('Unsupported marketplace URL.');
    }

    const trackedLink = await this.createAccesstradeTrackedLink(originalUrl, userId);
    const affiliateLink = await this.prisma.affiliateLink.create({
      data: {
        originalUrl,
        shortUrl: trackedLink,
        subId: userId,
        platform,
      },
    });

    return {
      id: affiliateLink.id,
      originalUrl: affiliateLink.originalUrl,
      affiliateUrl: affiliateLink.shortUrl,
      subId1: affiliateLink.subId,
      platform,
    };
  }

  private detectPlatform(originalUrl: string): SupportedPlatform | undefined {
    return MARKETPLACE_PATTERNS.find(({ pattern }) => pattern.test(originalUrl))?.platform;
  }

  private async createAccesstradeTrackedLink(
    originalUrl: string,
    userId: string,
  ): Promise<string> {
    const trackedUrl = new URL('https://go.isclix.com/deep_link');
    trackedUrl.searchParams.set('url', originalUrl);
    trackedUrl.searchParams.set('subid1', userId);

    return trackedUrl.toString();
  }
}
