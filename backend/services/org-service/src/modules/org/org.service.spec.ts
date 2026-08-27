/**
 * @file modules/org/org.service.spec.ts
 * @description Unit tests for OrgService.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { OrgService } from './org.service';
import { Organization } from '../../database/models/organization.model';
import { Invitation } from '../../database/models/invitation.model';

describe('OrgService', () => {
  let service: OrgService;
  let mockOrgModel: any;
  let mockInvitationModel: any;

  beforeEach(async () => {
    mockOrgModel = {
      findOne: jest.fn(),
      create: jest.fn(),
      findByPk: jest.fn(),
    };

    mockInvitationModel = {
      findOne: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrgService,
        {
          provide: getModelToken(Organization),
          useValue: mockOrgModel,
        },
        {
          provide: getModelToken(Invitation),
          useValue: mockInvitationModel,
        },
      ],
    }).compile();

    service = module.get<OrgService>(OrgService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an organization', async () => {
    mockOrgModel.findOne.mockResolvedValue(null);
    mockOrgModel.create.mockImplementation((data: any) => Promise.resolve({ id: 'org-uuid', ...data }));

    const result = await service.createOrg({
      name: 'Acme Corp',
      slug: 'acme-corp',
      ownerId: 'user-uuid',
    });

    expect(mockOrgModel.findOne).toHaveBeenCalledWith({ where: { slug: 'acme-corp' } });
    expect(result.name).toBe('Acme Corp');
  });

  it('should generate member invitation', async () => {
    mockOrgModel.findByPk.mockResolvedValue({ id: 'org-uuid', name: 'Acme Corp' });
    mockInvitationModel.create.mockImplementation((data: any) => Promise.resolve({ id: 'invite-uuid', ...data }));

    const result = await service.inviteMember('org-uuid', 'admin-uuid', {
      email: 'newmember@devlupsoft.com',
      role: 'auditor',
    });

    expect(mockInvitationModel.create).toHaveBeenCalled();
    expect(result.email).toBe('newmember@devlupsoft.com');
  });
});
