/**
 * @module common/decorators/current-user.decorator
 * @description Custom parameter decorator to extract the authenticated user.
 *
 * Purpose: Clean, reusable way to access the current user in controllers.
 * Usage: @CurrentUser() user: IJwtPayload
 */

import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

/**
 * Extracts the authenticated user from the request object.
 * The user is set by the JwtStrategy after successful token validation.
 *
 * @example
 * ```typescript
 * @Get('me')
 * getProfile(@CurrentUser() user: IJwtPayload) {
 *   return this.authService.getProfile(user.sub);
 * }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<Request>();
    const user = request.user;

    // If a specific property is requested, return just that property
    if (data && user) {
      return (user as Record<string, unknown>)[data];
    }

    return user;
  },
);
