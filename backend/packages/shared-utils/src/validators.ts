/**
 * @module validators
 * @description Common Zod validation schemas reused across services.
 *
 * Purpose: Single source of truth for shared validation rules (R-004).
 * Dependencies: zod (v4)
 */

import { z } from 'zod';

/** UUID v4 validator. */
export const uuidSchema = z.uuid('Must be a valid UUID');

/** Email validator with lowercase normalization. */
export const emailSchema = z
  .email('Must be a valid email address')
  .transform((val) => val.toLowerCase().trim());

/**
 * Password strength validator.
 * Requirements: ≥8 chars, uppercase, lowercase, number, special character.
 */
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must be at most 128 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

/** Pagination query parameters schema. */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

/** Organization name validator. */
export const orgNameSchema = z
  .string()
  .min(2, 'Organization name must be at least 2 characters')
  .max(100, 'Organization name must be at most 100 characters')
  .trim();

/** Helper to generate URL slug from name. */
export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

