import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { HealthCheckService, HealthCheck, SequelizeHealthIndicator } from '@nestjs/terminus';

import { Public, ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Health Probe')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: SequelizeHealthIndicator,
  ) {}

  @Public()
  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Project Service Liveness and Readiness Health Probe' })
  @ApiStandardResponses({ status: 200, description: 'Service health check passed' })
  check() {
    return this.health.check([
      () => this.db.pingCheck('database'),
    ]);
  }
}
