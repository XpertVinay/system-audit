/**
 * @file health.controller.ts
 * @description Health probe endpoint for Vulnerability Scanner Service.
 */

import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';

import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Public, ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private health: HealthCheckService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Vulnerability Scanner Service health check' })
  @ApiStandardResponses({ status: 200, description: 'Service is healthy' })
  @HealthCheck()
  check() {
    return this.health.check([]);
  }
}
