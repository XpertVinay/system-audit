/**
 * @file project.controller.ts
 * @description REST API controller for projects.
 */

import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Projects')
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new project target' })
  @ApiStandardResponses({ status: 201, description: 'Created project successfully', type: CreateProjectDto })
  async create(@Body() dto: CreateProjectDto) {
    const project = await this.projectService.create(dto);
    return { data: project };
  }

  @Get()
  @ApiOperation({ summary: 'List all active projects in an organization' })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'List of projects in organization', isArray: true })
  async findAll(@Query('orgId') orgId: string) {
    const projects = await this.projectService.findAllByOrg(orgId);
    return { data: projects };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get project details by ID' })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'Project details' })
  async findOne(@Param('id') id: string, @Query('orgId') orgId: string) {
    const project = await this.projectService.findByIdAndOrg(id, orgId);
    return { data: project };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update project details' })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'Project updated successfully' })
  async update(
    @Param('id') id: string,
    @Query('orgId') orgId: string,
    @Body() dto: UpdateProjectDto,
  ) {
    const updated = await this.projectService.update(id, orgId, dto);
    return { data: updated };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deactivate/Delete project' })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'Project deactivated successfully' })
  async remove(@Param('id') id: string, @Query('orgId') orgId: string) {
    await this.projectService.remove(id, orgId);
    return { data: { message: 'Project deactivated successfully' } };
  }
}
