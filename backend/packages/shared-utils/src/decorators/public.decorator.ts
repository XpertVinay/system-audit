/**
 * @module common/decorators/public.decorator
 * @description Decorator to mark routes as publicly accessible (no JWT required).
 */

import { SetMetadata } from '@nestjs/common';

/** Metadata key for the public route decorator. */
export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marks a route as public — bypasses JWT authentication.
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
