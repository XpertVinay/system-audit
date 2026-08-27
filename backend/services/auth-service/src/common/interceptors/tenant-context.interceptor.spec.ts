/**
 * @file common/interceptors/tenant-context.interceptor.spec.ts
 * @description Unit tests for TenantContextInterceptor.
 */

import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { of } from 'rxjs';
import { TenantContextInterceptor } from './tenant-context.interceptor';
import { HEADERS } from '@systemaudit/shared-utils';

describe('TenantContextInterceptor', () => {
  let interceptor: TenantContextInterceptor;

  beforeEach(() => {
    interceptor = new TenantContextInterceptor();
  });

  it('should inject x-tenant-id header when user has valid orgId', (done) => {
    const mockRequest: any = {
      headers: {},
      user: { sub: 'user-1', orgId: 'org-uuid-123' },
    };

    const mockExecutionContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
      }),
    } as ExecutionContext;

    const mockCallHandler = {
      handle: () => of('result'),
    };

    interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe(() => {
      expect(mockRequest.headers[HEADERS.TENANT_ID]).toBe('org-uuid-123');
      done();
    });
  });

  it('should throw UnauthorizedException if authenticated user has null/missing orgId', () => {
    const mockRequest: any = {
      headers: {},
      user: { sub: 'user-1', orgId: null },
    };

    const mockExecutionContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
      }),
    } as ExecutionContext;

    const mockCallHandler = {
      handle: () => of('result'),
    };

    expect(() => interceptor.intercept(mockExecutionContext, mockCallHandler)).toThrow(
      UnauthorizedException,
    );
  });

  it('should pass through unauthenticated public requests', (done) => {
    const mockRequest: any = {
      headers: {},
    };

    const mockExecutionContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
      }),
    } as ExecutionContext;

    const mockCallHandler = {
      handle: () => of('result'),
    };

    interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe((res) => {
      expect(res).toBe('result');
      expect(mockRequest.headers[HEADERS.TENANT_ID]).toBeUndefined();
      done();
    });
  });
});
