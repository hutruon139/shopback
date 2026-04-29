import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    LucideAngularModule,
  ],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  email = 'demo@shopback.vn';
  password = 'Demo123!';
  phoneNumber = '0900000000';

  async login(): Promise<void> {
    await this.submit(() => this.authService.login({
      email: this.email,
      password: this.password,
    }));
  }

  async register(): Promise<void> {
    await this.submit(() => this.authService.register({
      email: this.email,
      password: this.password,
    }));
  }

  async loginWithGoogleMock(): Promise<void> {
    await this.submit(() => this.authService.loginWithGoogleMock({
      googleId: `google-${this.email}`,
      email: this.email,
    }));
  }

  async loginWithOtpMock(): Promise<void> {
    await this.submit(() => this.authService.loginWithOtpMock({
      phoneNumber: this.phoneNumber,
      otpCode: '123456',
    }));
  }

  private async submit(action: () => Promise<unknown>): Promise<void> {
    try {
      this.isLoading.set(true);
      this.errorMessage.set(null);
      await action();
      await this.router.navigateByUrl('/dashboard');
    } catch {
      this.errorMessage.set('Không thể đăng nhập. Kiểm tra backend hoặc thông tin tài khoản.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
