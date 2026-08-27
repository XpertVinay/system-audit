/**
 * @file owasp.module.ts
 * @description Module bundling OwaspController and OwaspService.
 */

import { Module } from '@nestjs/common';
import { OwaspController } from './owasp.controller';
import { OwaspService } from './owasp.service';

@Module({
  controllers: [OwaspController],
  providers: [OwaspService],
  exports: [OwaspService],
})
export class OwaspModule {}
