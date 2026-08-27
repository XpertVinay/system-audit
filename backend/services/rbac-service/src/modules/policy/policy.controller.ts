import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PolicyService } from './policy.service';
import { CheckPermissionDto } from './dto/check-permission.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Policy Evaluation Engine')
@Controller('check')
export class PolicyController {
  constructor(private readonly policyService: PolicyService) {}

  @Post()
  @ApiOperation({ summary: 'Evaluate permission policy for user, org, resource, and action' })
  @ApiStandardResponses({ status: 200, description: 'Policy evaluation result with isAllowed status', type: CheckPermissionDto })
  async checkPermission(@Body() dto: CheckPermissionDto) {
    const result = await this.policyService.checkPermission(dto);
    return { data: result };
  }
}
