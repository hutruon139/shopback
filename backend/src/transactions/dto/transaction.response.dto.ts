import { TransactionStatus } from '@shopback-vietnam/shared';

export class TransactionResponseDto {
  id!: string;
  userId!: string;
  marketplace!: 'shopee' | 'lazada' | 'tiktok-shop';
  orderCode!: string;
  originalAmount!: number;
  commissionAmount!: number;
  cashbackAmount!: number;
  status!: TransactionStatus;
  trackedAt!: string;
}
