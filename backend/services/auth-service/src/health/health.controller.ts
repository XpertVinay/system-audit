/**
 * @module health/health.controller
 * @description Health check endpoints for container orchestration.
 *
 * Purpose: Expose /health (liveness) and /ready (readiness) probes (R-030).
 * Kubernetes uses these to determine if the pod should receive traffic.
 */

import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService, SequelizeHealthIndicator } from '@nestjs/terminus';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ApiStandardResponses } from '@systemaudit/shared-utils';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly dbHealth: SequelizeHealthIndicator,
  ) {}

  /**
   * Liveness probe — is the service alive?
   * Returns 200 if the process is running.
   */
  @Public()
  @Get()
  @ApiOperation({ summary: 'Liveness check' })
  @ApiStandardResponses({ status: 200, description: 'Service is alive' })
  @HealthCheck()
  liveness() {
    return this.health.check([]);
  }

  /**
   * Readiness probe — is the service ready to accept traffic?
   * Checks database connectivity.
   */
  @Public()
  @Get('ready')
  @ApiOperation({ summary: 'Readiness check' })
  @ApiStandardResponses({ status: 200, description: 'Service is ready' })
  @HealthCheck()
  readiness() {
    return this.health.check([
      () => this.dbHealth.pingCheck('database'),
    ]);
  }
}
