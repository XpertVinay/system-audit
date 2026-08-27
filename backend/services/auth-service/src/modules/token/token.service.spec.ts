/**
 * @file modules/token/token.service.spec.ts
 * @description Unit tests for TokenService.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { TokenService } from './token.service';
import { RefreshToken } from '../../database/models/refresh-token.model';
import { RedisService } from '../../redis/redis.service';
import { UserRole } from '@systemaudit/shared-types';

describe('TokenService', () => {
  let service: TokenService;
  let mockJwtService: any;
  let mockRefreshTokenModel: any;
  let mockRedisService: any;
  let mockConfigService: any;

  beforeEach(async () => {
    mockJwtService = {
      sign: jest.fn().mockReturnValue('mock.jwt.token'),
      decode: jest.fn().mockReturnValue({ exp: 1700000900, iat: 1700000000 }),
    };

    mockRefreshTokenModel = {
      create: jest.fn().mockResolvedValue({ id: 'rt-1' }),
      findOne: jest.fn(),
      update: jest.fn().mockResolvedValue([1]),
      sequelize: null,
    };

    mockRedisService = {
      set: jest.fn().mockResolvedValue('OK'),
      del: jest.fn().mockResolvedValue(1),
    };

    mockConfigService = {
      get: jest.fn((_key: string, defaultVal?: any) => defaultVal ?? 'test-config'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TokenService,
        { provide: JwtService, useValue: mockJwtService },
        { provide: getModelToken(RefreshToken), useValue: mockRefreshTokenModel },
        { provide: RedisService, useValue: mockRedisService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<TokenService>(TokenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('generateTokenPair', () => {
    it('should generate valid access and refresh token pair', async () => {
      const payload = {
        sub: 'user-uuid-1',
        email: 'test@devlupsoft.com',
        orgId: 'org-uuid-1',
        role: UserRole.ORG_ADMIN,
      };

      const tokens = await service.generateTokenPair(payload);

      expect(tokens.accessToken).toBe('mock.jwt.token');
      expect(tokens.refreshToken).toBeDefined();
      expect(tokens.expiresIn).toBe(900);
      expect(mockRefreshTokenModel.create).toHaveBeenCalled();
      expect(mockRedisService.set).toHaveBeenCalled();
    });
  });

  describe('revokeRefreshToken', () => {
    it('should update database row and remove Redis key', async () => {
      await service.revokeRefreshToken('raw-refresh-token');

      expect(mockRefreshTokenModel.update).toHaveBeenCalledWith(
        { revokedAt: expect.any(Date) },
        expect.objectContaining({ where: expect.objectContaining({ revokedAt: null }) }),
      );
      expect(mockRedisService.del).toHaveBeenCalled();
    });
  });
});
