/**
 * @module common/interceptors/logging.interceptor
 * @description Request/response logging interceptor with timing and correlation.
 *
 * Purpose: Log all incoming requests and outgoing responses with timing.
 * Security: Redacts sensitive headers (Authorization, Cookie).
 */

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { Request, Response } from 'express';
import { createLogger, generateRequestId, HEADERS } from '@systemaudit/shared-utils';
import { AUTH_SERVICE_CONSTANTS } from '../../constants/auth-service.constants';

const logger = createLogger({ serviceName: AUTH_SERVICE_CONSTANTS.SERVICE_NAME });

/**
 * Logs request entry and response with duration.
 * Attaches request-ID to all requests for tracing.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    // Ensure every request has a unique ID for correlation
    const requestId =
      (request.headers[HEADERS.REQUEST_ID] as string) ?? generateRequestId();
    request.headers[HEADERS.REQUEST_ID] = requestId;
    response.setHeader(HEADERS.REQUEST_ID, requestId);

    const { method, url } = request;
    const startTime = Date.now();

    logger.info({ requestId, method, url }, 'Incoming request');

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - startTime;
          logger.info(
            { requestId, method, url, statusCode: response.statusCode, duration: `${duration}ms` },
            'Request completed',
          );
        },
        error: (error: Error) => {
          const duration = Date.now() - startTime;
          logger.error(
            { requestId, method, url, duration: `${duration}ms`, error: error.message },
            'Request failed',
          );
        },
      }),
    );
  }
}
