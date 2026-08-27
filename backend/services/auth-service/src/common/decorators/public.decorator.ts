/**
 * @module common/decorators/public.decorator
 * @description Decorator to mark routes as publicly accessible (no JWT required).
 *
 * Purpose: Allow specific routes to bypass JWT authentication.
 * Usage: @Public() on controller methods or entire controllers.
 */

import { SetMetadata } from '@nestjs/common';

/** Metadata key for the public route decorator. */
export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marks a route as public — bypasses JWT authentication.
 *
 * @example
 * ```typescript
 * @Public()
 * @Get('health')
 * healthCheck() { return { status: 'ok' }; }
 * ```
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
