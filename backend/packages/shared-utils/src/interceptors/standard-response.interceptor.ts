/**
 * @module interceptors/standard-response.interceptor
 * @description Global NestJS interceptor formatting responses into standard envelope.
 *
 * Standard API Envelope:
 * {
 *   success: boolean,
 *   code: number,
 *   data: T | {} | [],
 *   meta_data: Record<string, any> | null,
 *   debug: Record<string, any> | null
 * }
 */

import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';
import { IApiResponse } from '@systemaudit/shared-types';
import { HEADERS } from '../constants';
import { generateRequestId } from '../crypto';

@Injectable()
export class StandardResponseInterceptor<T> implements NestInterceptor<T, IApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<IApiResponse<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const statusCode = response.statusCode || 200;

    const requestId = (request?.headers?.[HEADERS.REQUEST_ID] as string) ?? generateRequestId();

    return next.handle().pipe(
      map((result) => {
        // If controller result already matches complete standard response structure
        if (result && typeof result === 'object' && 'success' in result && 'code' in result && 'data' in result) {
          return {
            success: Boolean(result.success),
            code: Number(result.code),
            data: result.data ?? {},
            meta_data: result.meta_data ?? result.meta ?? null,
            debug: result.debug ?? (process.env.NODE_ENV !== 'production' ? { requestId, path: request.url, method: request.method } : null),
          };
        }

        // If result contains { data: ... } or { data: ..., meta: ... }
        let dataPayload: any;
        let metaDataPayload: any = null;

        if (result && typeof result === 'object' && ('data' in result || 'meta' in result || 'meta_data' in result)) {
          dataPayload = result.data !== undefined ? result.data : result;
          metaDataPayload = result.meta_data ?? result.meta ?? null;
        } else {
          dataPayload = result ?? {};
        }

        return {
          success: true,
          code: statusCode,
          data: dataPayload,
          meta_data: metaDataPayload,
          debug: process.env.NODE_ENV !== 'production' ? { requestId, path: request.url, method: request.method } : null,
        };
      }),
    );
  }
}
