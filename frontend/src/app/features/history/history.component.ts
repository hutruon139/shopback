import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <section class="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <p class="text-sm font-semibold uppercase tracking-wide text-emerald-600">History</p>
      <h2 class="mt-2 text-2xl font-bold text-slate-950">Cashback history</h2>
      <p class="mt-3 text-slate-600">
        This page is ready for real transaction history once the backend transaction API is connected.
      </p>
      <div class="mt-6 rounded-2xl bg-slate-50 p-5">
        <p class="text-sm font-medium text-slate-500">Preview total tracked</p>
        <p class="mt-2 text-3xl font-bold text-slate-950">{{ 1570000 | currency: 'VND' : 'symbol' : '1.0-0' }}</p>
      </div>
    </section>
  `,
})
export class HistoryComponent {}
