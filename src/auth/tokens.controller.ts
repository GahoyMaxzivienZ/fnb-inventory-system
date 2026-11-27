import { Body, Controller, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('tokens')
export class TokensController {
  constructor(private readonly authService: AuthService) {}

  // #2 Public: log in. Rate limited to 5 attempts per minute per IP (brute-force protection).
  @Post()
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
