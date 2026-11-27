import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Rejects requests that have no valid Bearer token with a 401 in the standard format.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser = any>(err: any, user: any): TUser {
    if (err || !user) {
      throw new UnauthorizedException({
        message: 'Unauthorized.',
        errors: ['Missing or invalid token.'],
      });
    }
    return user;
  }
}
