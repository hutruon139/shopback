export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  phoneNumber?: string;
  avatarUrl?: string;
  cashbackBalance: number;
  createdAt: string;
}
