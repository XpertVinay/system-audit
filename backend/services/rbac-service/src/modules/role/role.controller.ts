/**
 * @file role.controller.ts
 * @description Controller for roles endpoints.
 */

import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Roles')
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Get('system')
  @ApiOperation({ summary: 'List standard system roles' })
  @ApiStandardResponses({ status: 200, description: 'List of system roles', isArray: true })
  async getSystemRoles() {
    const roles = await this.roleService.findAllSystemRoles();
    return { data: roles };
  }

  @Get('org/:orgId')
  @ApiOperation({ summary: 'List custom roles for an organization' })
  @ApiStandardResponses({ status: 200, description: 'List of organization custom roles', isArray: true })
  async getOrgRoles(@Param('orgId') orgId: string) {
    const roles = await this.roleService.findOrgRoles(orgId);
    return { data: roles };
  }

  @Post('org/:orgId')
  @ApiOperation({ summary: 'Create custom role for organization' })
  @ApiStandardResponses({ status: 201, description: 'Created custom role', type: CreateRoleDto })
  async createOrgRole(@Param('orgId') orgId: string, @Body() dto: CreateRoleDto) {
    const role = await this.roleService.createCustomRole(orgId, dto);
    return { data: role };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get role details by ID' })
  @ApiStandardResponses({ status: 200, description: 'Role details' })
  async getRoleById(@Param('id') id: string) {
    const role = await this.roleService.findById(id);
    return { data: role };
  }
}
