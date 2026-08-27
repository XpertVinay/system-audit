import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { PermissionService } from './permission.service';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Permissions')
@Controller('permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Get()
  @ApiOperation({ summary: 'List all permissions registered in the system' })
  @ApiQuery({ name: 'resource', required: false })
  @ApiStandardResponses({ status: 200, description: 'List of permissions', isArray: true })
  async getPermissions(@Query('resource') resource?: string) {
    if (resource) {
      const perms = await this.permissionService.findByResource(resource);
      return { data: perms };
    }
    const perms = await this.permissionService.findAll();
    return { data: perms };
  }
}
