import { Injectable, signal } from '@angular/core';
import { TransactionStatus, UserProfile } from '@shopback-vietnam/shared';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  readonly user = signal<UserProfile>({
    id: 'demo-user',
    email: 'demo@shopback.vn',
    displayName: 'Demo Shopper',
    cashbackBalance: 15000,
    createdAt: new Date().toISOString(),
  });

  readonly latestTransaction = signal({
    marketplace: 'Shopee',
    status: TransactionStatus.Pending,
    cashbackAmount: 15000,
  });
}
