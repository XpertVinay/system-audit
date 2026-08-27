import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { TargetService } from './target.service';
import { CreateTargetDto } from './dto/create-target.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Project Targets')
@Controller('targets')
export class TargetController {
  constructor(private readonly targetService: TargetService) {}

  @Post()
  @ApiOperation({ summary: 'Add a new target (URL or Mobile binary) to project' })
  @ApiStandardResponses({ status: 201, description: 'Created project target with verification token', type: CreateTargetDto })
  async createTarget(@Body() dto: CreateTargetDto) {
    const target = await this.targetService.createTarget(dto);
    return { data: target };
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'List all targets for a project' })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'List of targets for project', isArray: true })
  async getProjectTargets(
    @Param('projectId') projectId: string,
    @Query('orgId') orgId: string,
  ) {
    const targets = await this.targetService.findByProject(projectId, orgId);
    return { data: targets };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get target details by ID' })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'Target details' })
  async getTargetById(@Param('id') id: string, @Query('orgId') orgId: string) {
    const target = await this.targetService.findById(id, orgId);
    return { data: target };
  }
}
