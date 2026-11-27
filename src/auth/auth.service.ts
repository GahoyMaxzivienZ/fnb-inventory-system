import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // #2 Credentials are verified here (bcrypt compare), then the JWT is created.
  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    const matches = user ? await bcrypt.compare(dto.password, user.password) : false;

    if (!user || !matches) {
      throw new UnauthorizedException({
        message: 'Invalid email or password.',
        errors: ['The email or password is incorrect.'],
      });
    }

    const payload = { sub: user.userId, email: user.email, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        userId: user.userId,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    };
  }
}
