/**
 * @module common/interceptors/tenant-context.interceptor
 * @description Extracts tenant (org_id) context from JWT and injects into request.
 *
 * Purpose: Enforce multi-tenant data isolation (R-001).
 * Security: org_id is ALWAYS derived from JWT — never from request body/params.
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
import { HEADERS, ERROR_CODES } from '@systemaudit/shared-utils';

/**
 * Extracts org_id from the authenticated user's JWT payload
 * and attaches it to the request headers for downstream consumers.
 *
 * Rule R-001: NEVER allow org_id from request body — always from JWT.
 */
@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();

    // Extract tenant context from authenticated user (set by JWT strategy)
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
