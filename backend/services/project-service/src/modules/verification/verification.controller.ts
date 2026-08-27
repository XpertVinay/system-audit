import { Controller, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { VerificationService } from './verification.service';
import { VerifyTargetDto } from './dto/verify-target.dto';
import { ApiStandardResponses } from '@systemaudit/shared-utils';

@ApiTags('Target Ownership Verification (LAW I)')
@Controller('targets')
export class VerificationController {
  constructor(private readonly verificationService: VerificationService) {}

  @Post(':id/verify')
  @ApiOperation({ summary: 'Initiate domain ownership verification for a target (LAW I)' })
  @ApiStandardResponses({ status: 200, description: 'Domain verification result' })
  async verifyTarget(@Param('id') id: string, @Body() dto: VerifyTargetDto) {
    const result = await this.verificationService.verifyTarget(id, dto);
    return { data: result };
  }
}
