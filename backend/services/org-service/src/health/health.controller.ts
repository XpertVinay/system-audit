/**
 * @module health/health.controller
 * @description Terminus health probe endpoint for org-service.
 */

import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, HealthCheck, SequelizeHealthIndicator } from '@nestjs/terminus';

import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Public, ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: SequelizeHealthIndicator,
  ) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Health check probe for organization service' })
  @ApiStandardResponses({ status: 200, description: 'Service health check passed' })
  @HealthCheck()
  check() {
    return this.health.check([() => this.db.pingCheck('database')]);
  }
}
