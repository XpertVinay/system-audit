/**
 * @module filters/http-exception.filter
 * @description Global exception filter producing structured error responses.
 */

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { IApiErrorResponse } from '@systemaudit/shared-types';
import { generateRequestId, createLogger } from '../index';
import { ERROR_CODES, HEADERS } from '../constants';

const logger = createLogger({ serviceName: 'http-exception-filter' });

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const requestId =
      (request.headers[HEADERS.REQUEST_ID] as string) ?? generateRequestId();

    let status: number;
    let errorCode: string;
    let message: string | string[];
    let details: any[] = [];

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const resp = exceptionResponse as Record<string, unknown>;
        if (Array.isArray(resp.message)) {
          message = 'Validation failed';
          details = resp.message;
        } else {
          message = (resp.message as string) ?? exception.message;
        }
        errorCode = this.mapStatusToErrorCode(status);
      } else {
        message = exception.message;
        errorCode = this.mapStatusToErrorCode(status);
      }
    } else {
      logger.error(
        {
          requestId,
          path: request.url,
          method: request.method,
          error: exception instanceof Error ? exception.stack : exception,
        },
        'Unhandled exception occurred',
      );

      status = HttpStatus.INTERNAL_SERVER_ERROR;
      errorCode = ERROR_CODES.ERR_INTERNAL;
      message = 'An internal server error occurred';
    }

    const errorResponse: IApiErrorResponse = {
      success: false,
      code: status,
      data: {
        error: errorCode,
        message,
        details,
      },
      meta_data: null,
      debug: process.env.NODE_ENV !== 'production' ? {
        requestId,
        path: request.url,
        method: request.method,
        timestamp: new Date().toISOString(),
      } : null,
    };

    response.setHeader(HEADERS.REQUEST_ID, requestId);
    response.status(status).json(errorResponse);
  }

  private mapStatusToErrorCode(status: number): string {
    const statusMap: Record<number, string> = {
      400: ERROR_CODES.ERR_VALIDATION,
      401: ERROR_CODES.ERR_UNAUTHORIZED,
      403: ERROR_CODES.ERR_FORBIDDEN,
      404: ERROR_CODES.ERR_NOT_FOUND,
      409: ERROR_CODES.ERR_CONFLICT,
      429: ERROR_CODES.ERR_RATE_LIMITED,
      500: ERROR_CODES.ERR_INTERNAL,
      503: ERROR_CODES.ERR_SERVICE_UNAVAILABLE,
    };

    return statusMap[status] ?? ERROR_CODES.ERR_INTERNAL;
  }
}
