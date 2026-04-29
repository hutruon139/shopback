export class AuthenticatedUserResponseDto {
  id!: string;
  email!: string | null;
  phoneNumber!: string | null;
  googleId!: string | null;
  avatar!: string | null;
}
