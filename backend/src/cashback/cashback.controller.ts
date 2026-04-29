import { Body, Controller, Post } from '@nestjs/common';
import { CashbackService } from './cashback.service';
import { CashbackCalculationResponseDto } from './dto/cashback-calculation.response.dto';
import { CalculateCashbackRequestDto } from './dto/calculate-cashback.request.dto';

@Controller('cashback')
export class CashbackController {
  constructor(private readonly cashbackService: CashbackService) {}

  @Post('calculate')
  calculateCashback(
    @Body() dto: CalculateCashbackRequestDto,
  ): CashbackCalculationResponseDto {
    return this.cashbackService.calculateCashback(dto);
  }
}
