/**
 * @module common/guards/jwt-auth.guard
 * @description JWT authentication guard for protecting routes.
 *
 * Purpose: Validate Bearer JWT tokens on protected endpoints (R-002).
 * Security: JWT validation is performed at both gateway AND service level.
 */

import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

/**
 * JWT Auth Guard — extends Passport's AuthGuard.
 * Skips validation for routes decorated with @Public().
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private readonly reflector: Reflector) {
    super();
  }

  /**
   * Determines if the current request should be authenticated.
   * Public routes (decorated with @Public()) bypass JWT validation.
   */
  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    return super.canActivate(context) as boolean | Promise<boolean>;
  }
}
