import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <section class="grid gap-5 md:grid-cols-2">
      <article class="rounded-3xl bg-emerald-600 p-6 text-white shadow-sm">
        <p class="text-sm font-semibold uppercase tracking-wide text-emerald-100">Wallet balance</p>
        <p class="mt-3 text-4xl font-bold">{{ currentUser()?.cashbackBalance ?? 0 | currency: 'VND' : 'symbol' : '1.0-0' }}</p>
        <p class="mt-3 text-emerald-50">Available for future withdrawal flow.</p>
      </article>

      <article class="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p class="text-sm font-semibold uppercase tracking-wide text-emerald-600">Lifetime cashback</p>
        <p class="mt-3 text-4xl font-bold text-slate-950">{{ currentUser()?.totalCashback ?? 0 | currency: 'VND' : 'symbol' : '1.0-0' }}</p>
        <p class="mt-3 text-slate-600">This will grow as approved transactions are reconciled.</p>
      </article>
    </section>
  `,
})
export class WalletComponent {
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;
}
