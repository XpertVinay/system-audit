/**
 * @module modules/user/user.controller
 * @description REST Controller for user profiles & preferences.
 */

import { Controller, Get, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { UserService } from './user.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get user preferences and profile details' })
  @ApiStandardResponses({ status: 200, description: 'Returns user profile' })
  async getProfile() {
    const profile = await this.userService.getProfile('demo-user-id');
    return { data: profile };
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update user profile and preferences' })
  @ApiStandardResponses({ status: 200, description: 'Profile updated successfully' })
  async updateProfile(@Body() dto: UpdateProfileDto) {
    const updated = await this.userService.updateProfile('demo-user-id', dto);
    return { data: updated };
  }
}
