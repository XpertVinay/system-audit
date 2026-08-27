/**
 * @module decorators/swagger-response.decorator
 * @description Helper decorators for generating standard 2xx, 4xx, and 5xx OpenAPI Swagger response documentation.
 */

import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';

export interface ApiStandardResponseOptions {
  status?: number;
  description?: string;
  type?: Type<any>;
  isArray?: boolean;
}

/**
 * Decorator to document standard successful 2xx responses in Swagger.
 */
export function ApiStandardResponse(options: ApiStandardResponseOptions = {}) {
  const status = options.status || 200;
  const description = options.description || 'Successful request';

  const baseProperties: Record<string, any> = {
    success: { type: 'boolean', example: true },
    code: { type: 'integer', example: status },
    meta_data: {
      type: 'object',
      nullable: true,
      example: {
        page: 1,
        limit: 10,
        total: 100,
        totalPages: 10,
        filters: {},
        sortings: {},
      },
    },
    debug: {
      type: 'object',
      nullable: true,
      example: null,
    },
  };

  if (!options.type) {
    return ApiResponse({
      status,
      description,
      schema: {
        type: 'object',
        properties: {
          ...baseProperties,
          data: { type: 'object', example: {} },
        },
      },
    });
  }

  const dataSchema = options.isArray
    ? { type: 'array', items: { $ref: getSchemaPath(options.type) } }
    : { $ref: getSchemaPath(options.type) };

  return applyDecorators(
    ApiExtraModels(options.type),
    ApiResponse({
      status,
      description,
      schema: {
        type: 'object',
        properties: {
          ...baseProperties,
          data: dataSchema,
        },
      },
    }),
  );
}

/**
 * Decorator to document standard 4xx and 5xx error responses in Swagger.
 */
export function ApiErrorResponses() {
  const createErrorSchema = (status: number, defaultMessage: string, errorCode: string) => ({
    type: 'object',
    properties: {
      success: { type: 'boolean', example: false },
      code: { type: 'integer', example: status },
      data: {
        type: 'object',
        properties: {
          error: { type: 'string', example: errorCode },
          message: { type: 'string', example: defaultMessage },
          details: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                field: { type: 'string', example: 'email' },
                message: { type: 'string', example: 'Must be a valid email address' },
              },
            },
            example: [],
          },
        },
      },
      meta_data: { type: 'object', nullable: true, example: null },
      debug: {
        type: 'object',
        nullable: true,
        example: {
          requestId: 'req_987654321',
          path: '/api/v1/resource',
          method: 'POST',
          timestamp: '2026-08-27T12:00:00.000Z',
        },
      },
    },
  });

  return applyDecorators(
    ApiResponse({ status: 400, description: '400 Bad Request — Validation or malformed payload', schema: createErrorSchema(400, 'Validation failed for request payload', 'ERR_VALIDATION') }),
    ApiResponse({ status: 401, description: '401 Unauthorized — Authentication token missing or invalid', schema: createErrorSchema(401, 'Authentication token missing or invalid', 'ERR_UNAUTHORIZED') }),
    ApiResponse({ status: 403, description: '403 Forbidden — Insufficient permissions', schema: createErrorSchema(403, 'Access denied for target resource', 'ERR_FORBIDDEN') }),
    ApiResponse({ status: 404, description: '404 Not Found — Target resource does not exist', schema: createErrorSchema(404, 'Requested resource not found', 'ERR_NOT_FOUND') }),
    ApiResponse({ status: 409, description: '409 Conflict — Resource state conflict', schema: createErrorSchema(409, 'Resource conflict or duplicate entry', 'ERR_CONFLICT') }),
    ApiResponse({ status: 422, description: '422 Unprocessable Entity — Domain rule violation', schema: createErrorSchema(422, 'Unprocessable entity or domain error', 'ERR_UNPROCESSABLE') }),
    ApiResponse({ status: 429, description: '429 Too Many Requests — Rate limit exceeded', schema: createErrorSchema(429, 'Rate limit exceeded, please retry later', 'ERR_RATE_LIMITED') }),
    ApiResponse({ status: 500, description: '500 Internal Server Error — Unexpected system failure', schema: createErrorSchema(500, 'An internal server error occurred', 'ERR_INTERNAL') }),
    ApiResponse({ status: 503, description: '503 Service Unavailable — Dependency error', schema: createErrorSchema(503, 'Service temporarily unavailable', 'ERR_SERVICE_UNAVAILABLE') }),
  );
}

/**
 * Combined decorator to document both successful 2xx response and standard 4xx/5xx error responses.
 */
export function ApiStandardResponses(options: ApiStandardResponseOptions = {}) {
  return applyDecorators(
    ApiStandardResponse(options),
    ApiErrorResponses(),
  );
}
