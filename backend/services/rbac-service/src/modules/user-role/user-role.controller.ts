import { Controller, Post, Get, Delete, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { UserRoleService } from './user-role.service';
import { AssignRoleDto } from './dto/assign-role.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('User Role Assignments')
@Controller('assignments')
export class UserRoleController {
  constructor(private readonly userRoleService: UserRoleService) {}

  @Post()
  @ApiOperation({ summary: 'Assign or update role for organization member' })
  @ApiStandardResponses({ status: 201, description: 'Role assigned successfully', type: AssignRoleDto })
  async assignRole(@Body() dto: AssignRoleDto) {
    const assignment = await this.userRoleService.assignRole(dto);
    return { data: assignment };
  }

  @Get()
  @ApiOperation({ summary: 'Get role assignment for a user in an organization' })
  @ApiQuery({ name: 'userId', required: true })
  @ApiQuery({ name: 'orgId', required: true })
  @ApiStandardResponses({ status: 200, description: 'Role assignment details' })
  async getAssignment(@Query('userId') userId: string, @Query('orgId') orgId: string) {
    const assignment = await this.userRoleService.getUserRoleAssignment(userId, orgId);
    return { data: assignment };
  }

  @Delete()
  @ApiOperation({ summary: 'Revoke role assignment for user in organization' })
  @ApiStandardResponses({ status: 200, description: 'Role assignment revoked successfully' })
  async removeAssignment(@Query('userId') userId: string, @Query('orgId') orgId: string) {
    await this.userRoleService.removeUserRoleAssignment(userId, orgId);
    return { data: { message: 'Role assignment revoked' } };
  }
}
