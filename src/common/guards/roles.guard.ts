import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { UserRole } from '../../users/entities/user.entity';

const ORDER = [UserRole.STAFF, UserRole.MANAGER, UserRole.ADMIN];
const label = (roles: UserRole[]) =>
  [...roles]
    .sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))
    .map((r) => r.charAt(0).toUpperCase() + r.slice(1))
    .join(' or ');

// Role-Based Access Control. Runs after JwtAuthGuard, so req.user already exists.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!roles || roles.length === 0) return true; // any authenticated user

    const user = context.switchToHttp().getRequest().user;
    if (user && roles.includes(user.role)) return true;

    throw new ForbiddenException({
      message: 'You do not have permission to perform this action.',
      errors: [`${label(roles)} role required.`],
    });
  }
}
