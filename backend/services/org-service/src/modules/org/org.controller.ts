/**
 * @module modules/org/org.controller
 * @description REST Controller for Organization management & member invitations.
 */

import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { OrgService } from './org.service';
import { CreateOrgDto, InviteMemberDto, AcceptInvitationDto } from './dto/org.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('organizations')
@Controller('organizations')
export class OrgController {
  constructor(private readonly orgService: OrgService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Organization' })
  @ApiStandardResponses({ status: 201, description: 'Organization created successfully' })
  async createOrg(@Body() dto: CreateOrgDto) {
    const org = await this.orgService.createOrg(dto);
    return { data: org };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get Organization by ID' })
  @ApiStandardResponses({ status: 200, description: 'Returns organization details' })
  async getOrg(@Param('id') id: string) {
    const org = await this.orgService.getOrgById(id);
    return { data: org };
  }

  @Post(':id/invitations')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Invite a new team member to an organization' })
  @ApiStandardResponses({ status: 201, description: 'Invitation sent successfully' })
  async inviteMember(
    @Param('id') orgId: string,
    @Body() dto: InviteMemberDto,
  ) {
    const invitation = await this.orgService.inviteMember(orgId, 'demo-user-id', dto);
    return { data: invitation };
  }

  @Post('invitations/accept')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Accept an organization invitation token' })
  @ApiStandardResponses({ status: 200, description: 'Invitation accepted successfully' })
  async acceptInvitation(@Body() dto: AcceptInvitationDto) {
    const result = await this.orgService.acceptInvitation(dto.token);
    return { data: result };
  }
}
