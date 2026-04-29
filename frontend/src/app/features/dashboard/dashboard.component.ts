import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../core/auth/auth.service';
import { AffiliateGenerateResponse } from '../../core/auth/auth.models';
import { DashboardService } from './dashboard.service';

interface TransactionRow {
  platform: string;
  amount: number;
  cashback: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CurrencyPipe,
    FormsModule,
    LucideAngularModule,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);
  private readonly dashboardService = inject(DashboardService);

  readonly currentUser = this.authService.currentUser;
  readonly isGenerating = signal(false);
  readonly generatedLink = signal<AffiliateGenerateResponse | null>(null);
  readonly errorMessage = signal<string | null>(null);
  readonly copyLabel = signal('Copy');
  readonly canGenerate = computed(() => this.productUrl.trim().length > 0 && !this.isGenerating());

  productUrl = '';

  readonly transactions: TransactionRow[] = [
    {
      platform: 'Shopee',
      amount: 450000,
      cashback: 27000,
      status: 'PENDING',
    },
    {
      platform: 'Lazada',
      amount: 890000,
      cashback: 53400,
      status: 'APPROVED',
    },
    {
      platform: 'TikTok Shop',
      amount: 230000,
      cashback: 13800,
      status: 'REJECTED',
    },
  ];

  async generateLink(): Promise<void> {
    const userId = this.currentUser()?.id;

    if (!userId) {
      this.errorMessage.set('Bạn cần đăng nhập lại để tạo link hoàn tiền.');
      return;
    }

    try {
      this.isGenerating.set(true);
      this.errorMessage.set(null);
      this.copyLabel.set('Copy');
      const result = await this.dashboardService.generateAffiliateLink({
        originalUrl: this.productUrl,
        userId,
      });
      this.generatedLink.set(result);
    } catch {
      this.errorMessage.set('Không thể tạo link. Hãy kiểm tra URL sản phẩm và backend.');
    } finally {
      this.isGenerating.set(false);
    }
  }

  async copyGeneratedLink(): Promise<void> {
    const affiliateUrl = this.generatedLink()?.affiliateUrl;

    if (!affiliateUrl) {
      return;
    }

    await navigator.clipboard.writeText(affiliateUrl);
    this.copyLabel.set('Copied');
    window.setTimeout(() => this.copyLabel.set('Copy'), 1500);
  }

  statusClasses(status: TransactionRow['status']): string {
    const classes: Record<TransactionRow['status'], string> = {
      APPROVED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
      PENDING: 'bg-amber-50 text-amber-700 ring-amber-600/20',
      REJECTED: 'bg-red-50 text-red-700 ring-red-600/20',
    };
    return classes[status];
  }
}
