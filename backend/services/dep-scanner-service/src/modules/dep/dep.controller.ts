/**
 * @file dep.controller.ts
 * @description API Endpoints for dependency vulnerability scanning & package health.
 */

import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DepService } from './dep.service';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Dependencies')
@Controller('dependencies')
export class DepController {
  constructor(private readonly depService: DepService) {}

  @Get(':projectId')
  @ApiOperation({ summary: 'Analyze project dependencies for vulnerabilities & updates' })
  @ApiStandardResponses({ status: 200, description: 'Dependency audit report' })
  async analyzeDependencies(@Param('projectId') projectId: string) {
    const report = await this.depService.analyzeDependencies(projectId);
    return { data: report };
  }
}
