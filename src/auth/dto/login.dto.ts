import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'email must be a valid email address.' })
  email: string;

  @IsNotEmpty()
  password: string;
}
