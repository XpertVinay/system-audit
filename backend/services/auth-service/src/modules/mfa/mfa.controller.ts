/**
 * @module modules/mfa/mfa.controller
 * @description Controller serving MFA setup and verification endpoints.
 */

import { Controller, Post, Body, UseGuards, HttpCode, HttpStatus, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiProperty } from '@nestjs/swagger';
import { MfaService, IMfaSetupResult } from './mfa.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { IJwtPayload, IApiResponse } from '@systemaudit/shared-types';
import { ApiStandardResponses } from '@systemaudit/shared-utils';
import { AuthService } from '../auth/auth.service';
import { IsString, Length } from 'class-validator';

export class VerifyMfaDto {
  @ApiProperty({ description: '6-digit TOTP verification code from authenticator app', example: '123456' })
  @IsString()
  @Length(6, 6, { message: 'MFA code must be exactly 6 digits' })
  code!: string;
}

@ApiTags('mfa')
@Controller('auth/mfa')
export class MfaController {
  constructor(
    private readonly mfaService: MfaService,
    private readonly authService: AuthService,
  ) {}

  @Post('setup')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Generate TOTP secret and QR code for MFA setup' })
  @ApiStandardResponses({ status: 200, description: 'Returns secret, otpauth URL, and QR code Data URL' })
  async setupMfa(@CurrentUser() user: IJwtPayload): Promise<IApiResponse<IMfaSetupResult>> {
    const setupData = await this.mfaService.generateMfaSecret(user.email);
    // Save transient secret to user record
    await this.authService.saveMfaSecret(user.sub, setupData.secret);
    return { data: setupData };
  }

  @Post('verify')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify 6-digit MFA code and enable MFA for user account' })
  @ApiStandardResponses({ status: 200, description: 'MFA enabled successfully' })
  async verifyMfa(
    @CurrentUser() user: IJwtPayload,
    @Body() dto: VerifyMfaDto,
  ): Promise<IApiResponse<{ success: boolean; message: string }>> {
    const mfaSecret = await this.authService.getUserMfaSecret(user.sub);
    if (!mfaSecret) {
      throw new BadRequestException('MFA setup must be initiated first');
    }

    const isValid = this.mfaService.verifyMfaCode(mfaSecret, dto.code);
    if (!isValid) {
      throw new BadRequestException('Invalid 6-digit MFA verification code');
    }

    await this.authService.enableUserMfa(user.sub);
    return { data: { success: true, message: 'MFA successfully enabled' } };
  }
}
