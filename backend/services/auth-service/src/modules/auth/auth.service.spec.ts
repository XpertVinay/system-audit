/**
 * @file modules/auth/auth.service.spec.ts
 * @description Unit tests for AuthService.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { AuthService } from './auth.service';
import { TokenService } from '../token/token.service';
import { RedisService } from '../../redis/redis.service';
import { User } from '../../database/models/user.model';
import { AuthProvider, UserRole, IOAuthProfile } from '@systemaudit/shared-types';

describe('AuthService', () => {
  let service: AuthService;
  let mockUserModel: any;
  let mockTokenService: any;
  let mockRedisService: any;

  const mockOAuthProfile: IOAuthProfile = {
    provider: AuthProvider.GOOGLE,
    providerId: 'google-123',
    email: 'test@devlupsoft.com',
    name: 'Test User',
    avatarUrl: 'https://example.com/avatar.png',
  };

  beforeEach(async () => {
    mockUserModel = {
      findOne: jest.fn(),
      create: jest.fn(),
      findByPk: jest.fn(),
    };

    mockTokenService = {
      generateTokenPair: jest.fn(),
      rotateRefreshToken: jest.fn(),
      revokeRefreshToken: jest.fn(),
    };

    mockRedisService = {
      get: jest.fn(),
      set: jest.fn(),
      del: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getModelToken(User),
          useValue: mockUserModel,
        },
        {
          provide: TokenService,
          useValue: mockTokenService,
        },
        {
          provide: RedisService,
          useValue: mockRedisService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateOAuthLogin', () => {
    it('should create new user with auto-provisioned orgId and ORG_ADMIN role if user does not exist', async () => {
      mockUserModel.findOne.mockResolvedValue(null);
      mockUserModel.create.mockImplementation((data: any) => Promise.resolve({ id: 'user-uuid-1', ...data }));
      mockTokenService.generateTokenPair.mockResolvedValue({
        accessToken: 'access-token-jwt',
        refreshToken: 'refresh-token-opaque',
        expiresIn: 900,
        tokenType: 'Bearer',
      });

      const response = await service.validateOAuthLogin(mockOAuthProfile);

      expect(mockUserModel.findOne).toHaveBeenCalledWith({ where: { email: mockOAuthProfile.email } });
      expect(mockUserModel.create).toHaveBeenCalledWith(
        expect.objectContaining({
          email: mockOAuthProfile.email,
          authProvider: AuthProvider.GOOGLE,
          role: UserRole.ORG_ADMIN,
          orgId: expect.any(String),
        }),
      );
      expect(response.user.role).toBe(UserRole.ORG_ADMIN);
      expect(response.user.orgId).toBeDefined();
    });

    it('should update lastLoginAt for an existing user', async () => {
      const existingUser = {
        id: 'user-uuid-existing',
        email: mockOAuthProfile.email,
        authProvider: AuthProvider.GOOGLE,
        orgId: 'org-uuid-existing',
        role: UserRole.ORG_ADMIN,
        update: jest.fn().mockResolvedValue(true),
      };
      mockUserModel.findOne.mockResolvedValue(existingUser);
      mockTokenService.generateTokenPair.mockResolvedValue({
        accessToken: 'access-token-jwt',
        refreshToken: 'refresh-token-opaque',
        expiresIn: 900,
        tokenType: 'Bearer',
      });

      const response = await service.validateOAuthLogin(mockOAuthProfile);

      expect(existingUser.update).toHaveBeenCalledWith(
        expect.objectContaining({ lastLoginAt: expect.any(Date) }),
      );
      expect(response.user.id).toBe(existingUser.id);
    });
  });
});
