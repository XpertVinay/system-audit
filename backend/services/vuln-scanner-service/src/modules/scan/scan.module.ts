/**
 * @file scan.module.ts
 * @description NestJS module bundling ScanController and ScanService.
 */

import { Module } from '@nestjs/common';
import { ScanController } from './scan.controller';
import { ScanService } from './scan.service';

@Module({
  controllers: [ScanController],
  providers: [ScanService],
  exports: [ScanService],
})
export class ScanModule {}
