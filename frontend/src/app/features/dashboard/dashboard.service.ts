import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '../../core/api.config';
import { AffiliateGenerateRequest, AffiliateGenerateResponse } from '../../core/auth/auth.models';
import { AuthService } from '../../core/auth/auth.service';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly authService = inject(AuthService);

  async generateAffiliateLink(dto: AffiliateGenerateRequest): Promise<AffiliateGenerateResponse> {
    const response = await fetch(`${API_BASE_URL}/affiliate/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.authService.authHeaders(),
      },
      body: JSON.stringify(dto),
    });

    if (!response.ok) {
      throw new Error(`Affiliate generation failed with status ${response.status}`);
    }

    return response.json() as Promise<AffiliateGenerateResponse>;
  }
}
