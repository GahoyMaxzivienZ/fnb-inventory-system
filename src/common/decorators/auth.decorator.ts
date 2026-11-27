import { applyDecorators, createParamDecorator, ExecutionContext, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from './roles.decorator';
import { UserRole } from '../../users/entities/user.entity';

// @Auth()                                  -> any logged-in user
// @Auth(UserRole.ADMIN)                    -> admin only
// @Auth(UserRole.MANAGER, UserRole.ADMIN)  -> manager or admin
export const Auth = (...roles: UserRole[]) =>
  applyDecorators(UseGuards(JwtAuthGuard, RolesGuard), Roles(...roles));

export interface AuthUser {
  userId: number;
  email: string;
  role: UserRole;
}

// Gives a controller method the user that was read from the JWT.
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser => ctx.switchToHttp().getRequest().user,
);
