import { Body, Controller, Post } from '@nestjs/common';
import { AffiliateService } from './affiliate.service';
import { AffiliateLinkResponseDto } from './dto/affiliate-link.response.dto';
import { CreateAffiliateLinkRequestDto } from './dto/create-affiliate-link.request.dto';

@Controller('affiliate')
export class AffiliateController {
  constructor(private readonly affiliateService: AffiliateService) {}

  @Post('links')
  createAffiliateLink(
    @Body() dto: CreateAffiliateLinkRequestDto,
  ): Promise<AffiliateLinkResponseDto> {
    return this.affiliateService.generateLink(dto.originalUrl, dto.userId);
  }

  @Post('generate')
  generateAffiliateLink(
    @Body() dto: CreateAffiliateLinkRequestDto,
  ): Promise<AffiliateLinkResponseDto> {
    return this.affiliateService.generateLink(dto.originalUrl, dto.userId);
  }
}
