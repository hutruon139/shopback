export interface AffiliateLinkRequest {
  userId: string;
  originalUrl: string;
  marketplace: 'shopee' | 'lazada' | 'tiktok-shop';
}

export interface AffiliateLinkResponse {
  originalUrl: string;
  affiliateUrl: string;
  subId1: string;
}
