/**
 * @module token/token.module
 * @description NestJS module for token management.
 *
 * Purpose: Wire up JWT module, Sequelize RefreshToken model, and token service.
 * Dependencies: @nestjs/jwt, @nestjs/sequelize, ConfigModule.
 */

import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TokenService } from './token.service';
import { RefreshToken } from '../../database/models/refresh-token.model';

@Module({
  imports: [
    SequelizeModule.forFeature([RefreshToken]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const secret = configService.get<string>('jwt.secret');
        if (!secret) {
          throw new Error('FATAL: JWT_SECRET environment variable is missing in TokenModule.');
        }

        return {
          secret,
          signOptions: {
            expiresIn: (configService.get<string>('jwt.accessTokenExpiry') || '15m') as any,
            issuer: configService.get<string>('jwt.issuer'),
            audience: configService.get<string>('jwt.audience'),
          },
        };
      },
    }),
  ],
  providers: [TokenService],
  exports: [TokenService, JwtModule],
})
export class TokenModule {}
