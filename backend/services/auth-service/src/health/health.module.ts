/**
 * @module health/health.module
 * @description Health check module for liveness and readiness probes.
 *
 * Purpose: Expose /health and /ready endpoints for container orchestration (R-030).
 * Dependencies: @nestjs/terminus
 */

import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
})
export class HealthModule {}
