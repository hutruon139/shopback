import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { HomeService } from './home.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private readonly homeService = inject(HomeService);

  readonly user = this.homeService.user;
  readonly latestTransaction = this.homeService.latestTransaction;
  readonly welcomeMessage = computed(() => `Xin chao, ${this.user().displayName}`);
}
