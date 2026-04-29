import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { API_BASE_URL } from '../api.config';
import {
  AuthTokenResponse,
  CurrentUser,
  EmailLoginRequest,
  GoogleMockLoginRequest,
  OtpMockLoginRequest,
  RegisterRequest,
} from './auth.models';

const TOKEN_STORAGE_KEY = 'shopback_access_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly currentUserSignal = signal<CurrentUser | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => Boolean(this.token));

  get token(): string | null {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  }

  async register(dto: RegisterRequest): Promise<CurrentUser> {
    const token = await this.request<AuthTokenResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
    return this.handleAuthToken(token);
  }

  async login(dto: EmailLoginRequest): Promise<CurrentUser> {
    const token = await this.request<AuthTokenResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
    return this.handleAuthToken(token);
  }

  async loginWithGoogleMock(dto: GoogleMockLoginRequest): Promise<CurrentUser> {
    const token = await this.request<AuthTokenResponse>('/auth/google/mock', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
    return this.handleAuthToken(token);
  }

  async loginWithOtpMock(dto: OtpMockLoginRequest): Promise<CurrentUser> {
    const token = await this.request<AuthTokenResponse>('/auth/otp/mock', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
    return this.handleAuthToken(token);
  }

  async loadCurrentUser(): Promise<CurrentUser | null> {
    if (!this.token) {
      this.currentUserSignal.set(null);
      return null;
    }

    const user = await this.request<CurrentUser>('/users/me', {}, true);
    this.currentUserSignal.set(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    this.currentUserSignal.set(null);
  }

  authHeaders(): Record<string, string> {
    const token = this.token;
    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  }

  private async handleAuthToken(response: AuthTokenResponse): Promise<CurrentUser> {
    localStorage.setItem(TOKEN_STORAGE_KEY, response.access_token);
    const user = await this.loadCurrentUser();

    if (!user) {
      throw new Error('Unable to load authenticated user.');
    }

    return user;
  }

  private async request<T>(
    path: string,
    init: RequestInit = {},
    authenticated = false,
  ): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(authenticated ? this.authHeaders() : {}),
        ...(init.headers ?? {}),
      },
    });

    if (response.status === 401) {
      this.logout();
      void this.router.navigateByUrl('/login');
    }

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json() as Promise<T>;
  }
}
