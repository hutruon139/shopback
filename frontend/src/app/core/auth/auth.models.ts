export interface AuthTokenResponse {
  access_token: string;
}

export interface CurrentUser {
  id: string;
  email: string | null;
  phoneNumber: string | null;
  googleId: string | null;
  avatar: string | null;
  cashbackBalance?: number;
  totalCashback?: number;
}

export interface EmailLoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends EmailLoginRequest {
  avatar?: string;
}

export interface GoogleMockLoginRequest {
  googleId: string;
  email?: string;
  avatar?: string;
}

export interface OtpMockLoginRequest {
  phoneNumber: string;
  otpCode: string;
}

export interface AffiliateGenerateRequest {
  originalUrl: string;
  userId: string;
}

export interface AffiliateGenerateResponse {
  id: string;
  originalUrl: string;
  affiliateUrl: string;
  subId1: string;
  platform: 'SHOPEE' | 'LAZADA' | 'TIKTOK_SHOP';
}
