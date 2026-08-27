/**
 * @module interceptors/tenant-context.interceptor
 * @description Extracts tenant (org_id) context from JWT and injects into request header.
 */

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import { HEADERS, ERROR_CODES } from '../constants';

@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();

    const user = request.user as { orgId?: string | null } | undefined;

    if (user) {
      if (!user.orgId) {
        throw new UnauthorizedException(ERROR_CODES.ERR_TENANT_NOT_FOUND);
      }
      request.headers[HEADERS.TENANT_ID] = user.orgId;
    }

    return next.handle();
  }
}
