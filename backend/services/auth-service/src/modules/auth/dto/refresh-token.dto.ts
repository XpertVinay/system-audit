/**
 * @module auth/dto/refresh-token.dto
 * @description DTO for refresh token requests.
 *
 * Purpose: Validate refresh token input (R-004).
 * Dependencies: class-validator, @nestjs/swagger
 */

import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Request body for token refresh and logout endpoints.
 */
export class RefreshTokenDto {
  @ApiPropertyOptional({ description: 'The refresh token to exchange or revoke' })
  @IsString()
  @IsOptional()
  readonly refreshToken?: string;
}
