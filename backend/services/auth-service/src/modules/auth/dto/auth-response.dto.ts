/**
 * @module auth/dto/auth-response.dto
 * @description Data transfer objects for auth API responses.
 *
 * Purpose: Define response shapes for auth endpoints.
 * Dependencies: class-validator, @nestjs/swagger
 */

import { ApiProperty } from '@nestjs/swagger';

/**
 * User profile in auth responses.
 */
export class UserResponseDto {
  @ApiProperty({ description: 'User unique identifier (UUID)' })
  readonly id: string;

  @ApiProperty({ description: 'User email address' })
  readonly email: string;

  @ApiProperty({ description: 'User display name' })
  readonly name: string;

  @ApiProperty({ description: 'User avatar URL', nullable: true })
  readonly avatarUrl: string | null;

  @ApiProperty({ description: 'Authentication provider (google, local, etc.)' })
  readonly authProvider: string;

  @ApiProperty({ description: 'User role', example: 'viewer' })
  readonly role: string;

  @ApiProperty({ description: 'Whether MFA is enabled' })
  readonly isMfaEnabled: boolean;
}

/**
 * Token pair in auth responses.
 */
export class TokensResponseDto {
  @ApiProperty({ description: 'JWT access token' })
  readonly accessToken: string;

  @ApiProperty({ description: 'Opaque refresh token' })
  readonly refreshToken: string;

  @ApiProperty({ description: 'Access token expiry in seconds', example: 900 })
  readonly expiresIn: number;

  @ApiProperty({ description: 'Token type', example: 'Bearer' })
  readonly tokenType: 'Bearer';
}

/**
 * Complete auth response with tokens and user profile.
 */
export class AuthResponseDto {
  @ApiProperty({ type: TokensResponseDto })
  readonly tokens: TokensResponseDto;

  @ApiProperty({ type: UserResponseDto })
  readonly user: UserResponseDto;
}
