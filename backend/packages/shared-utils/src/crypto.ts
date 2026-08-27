/**
 * @module crypto
 * @description Cryptographic utility functions for hashing, token generation.
 *
 * Purpose: Centralize crypto operations to avoid inconsistent implementations.
 * Security: Uses Node.js native crypto — no third-party crypto libraries.
 */

import { randomBytes, createHash } from 'crypto';
import { v4 as uuidv4 } from 'uuid';

/**
 * Generates a cryptographically secure random token.
 *
 * @param length - Token length in bytes (output is hex, so string length = 2x)
 * @returns Hex-encoded random token
 */
export function generateSecureToken(length = 32): string {
  return randomBytes(length).toString('hex');
}

/**
 * Generates a SHA-256 hash of the input.
 * Used for hashing refresh tokens before database storage.
 *
 * @param input - String to hash
 * @returns SHA-256 hex digest
 */
export function sha256Hash(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

/**
 * Generates a UUID v4.
 * Wraps uuid library for consistent usage.
 *
 * @returns UUID v4 string
 */
export function generateUuid(): string {
  return uuidv4();
}

/**
 * Generates a request ID with a prefix for easy identification in logs.
 *
 * @returns Request ID string (e.g., "req-a1b2c3d4...")
 */
export function generateRequestId(): string {
  return `req-${generateSecureToken(12)}`;
}
