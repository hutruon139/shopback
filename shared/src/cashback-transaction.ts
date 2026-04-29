import { TransactionStatus } from './transaction-status';

export interface CashbackTransaction {
  id: string;
  userId: string;
  marketplace: 'shopee' | 'lazada' | 'tiktok-shop';
  orderCode: string;
  originalAmount: number;
  commissionAmount: number;
  cashbackAmount: number;
  status: TransactionStatus;
  trackedAt: string;
  approvedAt?: string;
}
