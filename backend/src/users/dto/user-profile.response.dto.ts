export class UserProfileResponseDto {
  id!: string;
  email!: string | null;
  phoneNumber!: string | null;
  googleId!: string | null;
  avatar!: string | null;
  cashbackBalance!: number;
  totalCashback!: number;
}
