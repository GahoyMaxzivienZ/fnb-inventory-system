import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

// Secure password policy: at least 8 characters, with letters and numbers.
export const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
export const PASSWORD_MESSAGE =
  'password must be at least 8 characters and contain letters and numbers.';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  fullName: string;

  @IsEmail({}, { message: 'email must be a valid email address.' })
  @MaxLength(150)
  email: string;

  @Matches(PASSWORD_RULE, { message: PASSWORD_MESSAGE })
  password: string;
}
