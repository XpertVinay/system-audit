/**
 * @file modules/user/user.service.spec.ts
 * @description Unit tests for UserService.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { UserService } from './user.service';
import { UserProfile } from '../../database/models/user-profile.model';

describe('UserService', () => {
  let service: UserService;
  let mockProfileModel: any;

  beforeEach(async () => {
    mockProfileModel = {
      findOne: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getModelToken(UserProfile),
          useValue: mockProfileModel,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return profile or auto-create if not found', async () => {
    mockProfileModel.findOne.mockResolvedValue(null);
    mockProfileModel.create.mockResolvedValue({
      id: 'profile-uuid',
      userId: 'test-user-id',
      preferredLocale: 'en_US',
      timezone: 'UTC',
    });

    const result = await service.getProfile('test-user-id');

    expect(mockProfileModel.findOne).toHaveBeenCalledWith({ where: { userId: 'test-user-id' } });
    expect(mockProfileModel.create).toHaveBeenCalled();
    expect(result.userId).toBe('test-user-id');
  });
});
