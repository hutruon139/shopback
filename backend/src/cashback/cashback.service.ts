import { Injectable } from '@nestjs/common';
import { CashbackCalculationResponseDto } from './dto/cashback-calculation.response.dto';
import { CalculateCashbackRequestDto } from './dto/calculate-cashback.request.dto';

const DEFAULT_CASHBACK_RATE = 0.75;

@Injectable()
export class CashbackService {
  calculateCashback(dto: CalculateCashbackRequestDto): CashbackCalculationResponseDto {
    const cashbackRate = dto.cashbackRate ?? DEFAULT_CASHBACK_RATE;
    const cashbackAmount = Math.round(dto.commissionAmount * cashbackRate);

    return {
      commissionAmount: dto.commissionAmount,
      cashbackRate,
      cashbackAmount,
    };
  }
}
