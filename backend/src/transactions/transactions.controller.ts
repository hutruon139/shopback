import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { TransactionResponseDto } from './dto/transaction.response.dto';
import { UpdateTransactionStatusRequestDto } from './dto/update-transaction-status.request.dto';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  findAll(): TransactionResponseDto[] {
    return this.transactionsService.findAll();
  }

  @Patch(':transactionId/status')
  updateStatus(
    @Param('transactionId') transactionId: string,
    @Body() dto: UpdateTransactionStatusRequestDto,
  ): TransactionResponseDto {
    return this.transactionsService.updateStatus(transactionId, dto);
  }
}
