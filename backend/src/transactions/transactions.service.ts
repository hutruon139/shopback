import { Injectable, NotFoundException } from '@nestjs/common';
import { TransactionStatus } from '@shopback-vietnam/shared';
import { TransactionResponseDto } from './dto/transaction.response.dto';
import { UpdateTransactionStatusRequestDto } from './dto/update-transaction-status.request.dto';

@Injectable()
export class TransactionsService {
  private readonly transactions: TransactionResponseDto[] = [
    {
      id: 'txn-demo',
      userId: 'demo-user',
      marketplace: 'shopee',
      orderCode: 'SP-DEMO-001',
      originalAmount: 250000,
      commissionAmount: 20000,
      cashbackAmount: 15000,
      status: TransactionStatus.Pending,
      trackedAt: new Date().toISOString(),
    },
  ];

  findAll(): TransactionResponseDto[] {
    return this.transactions;
  }

  updateStatus(
    transactionId: string,
    dto: UpdateTransactionStatusRequestDto,
  ): TransactionResponseDto {
    const transaction = this.transactions.find((item) => item.id === transactionId);

    if (!transaction) {
      throw new NotFoundException('Transaction not found.');
    }

    transaction.status = dto.status;
    return transaction;
  }
}
