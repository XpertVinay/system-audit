/**
 * @module api-response.types
 * @description Standardized API response envelope types used across all services.
 *
 * Purpose: Enforce consistent API responses per R-014.
 * All endpoints must return this envelope shape.
 */

/**
 * Standard success response envelope.
 * Used for all successful API responses.
 */
export interface IApiResponse<T> {
  readonly data: T;
  readonly meta?: IPaginationMeta;
  readonly links?: IPaginationLinks;
}

/**
 * Pagination metadata for list endpoints.
 */
export interface IPaginationMeta {
  readonly page: number;
  readonly limit: number;
  readonly total: number;
  readonly totalPages: number;
}

/**
 * HATEOAS-style pagination links.
 */
export interface IPaginationLinks {
  readonly self: string;
  readonly next: string | null;
  readonly prev: string | null;
  readonly first: string;
  readonly last: string;
}

/**
 * Standard error response envelope matching { success, code, data, meta_data, debug }.
 */
export interface IApiErrorResponse {
  readonly success: false;
  readonly code: number;
  readonly data: {
    readonly error: string;
    readonly message: string | string[];
    readonly requestId?: string;
    readonly timestamp?: string;
    readonly details?: ReadonlyArray<IValidationError>;
  } | Record<string, any>;
  readonly meta_data: Record<string, any> | null;
  readonly debug: Record<string, any> | null;
}

/**
 * Standard legacy error payload definition.
 * Never exposes internal details (R-005).
 */
export interface IApiError {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly requestId: string;
    readonly timestamp: string;
    readonly details?: ReadonlyArray<IValidationError>;
  };
}

/**
 * Field-level validation error detail.
 */
export interface IValidationError {
  readonly field: string;
  readonly message: string;
  readonly value?: unknown;
}
