/**
 * @file dep.module.ts
 * @description Module bundling DepController and DepService.
 */

import { Module } from '@nestjs/common';
import { DepController } from './dep.controller';
import { DepService } from './dep.service';

@Module({
  controllers: [DepController],
  providers: [DepService],
  exports: [DepService],
})
export class DepModule {}
