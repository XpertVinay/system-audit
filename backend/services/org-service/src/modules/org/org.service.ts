/**
 * @module modules/org/org.service
 * @description Business logic service for Organizations & Member Invitations (`P1-S2-002`, `P1-S2-003`).
 */

import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Organization } from '../../database/models/organization.model';
import { Invitation } from '../../database/models/invitation.model';
import { createLogger, generateSecureToken } from '@systemaudit/shared-utils';
import { ORG_SERVICE_CONSTANTS } from '../../constants/org-service.constants';

const logger = createLogger({ serviceName: 'org-service' });

export interface ICreateOrgDto {
  readonly name: string;
  readonly slug: string;
  readonly ownerId: string;
}

export interface IInviteMemberDto {
  readonly email: string;
  readonly role: string;
}

@Injectable()
export class OrgService {
  constructor(
    @InjectModel(Organization)
    private readonly orgModel: typeof Organization,
    @InjectModel(Invitation)
    private readonly invitationModel: typeof Invitation,
  ) {}

  /**
   * Creates a new Organization entity.
   */
  async createOrg(dto: ICreateOrgDto): Promise<Organization> {
    const existing = await this.orgModel.findOne({ where: { slug: dto.slug } });
    if (existing) {
      throw new ConflictException('Organization slug is already taken');
    }

    const org = await this.orgModel.create({
      name: dto.name,
      slug: dto.slug,
      ownerId: dto.ownerId,
    });
    logger.info({ orgId: org.id, slug: org.slug }, 'Successfully created new organization');
    return org;
  }

  /**
   * Retrieves an organization by ID.
   */
  async getOrgById(orgId: string): Promise<Organization> {
    const org = await this.orgModel.findByPk(orgId);
    if (!org) {
      throw new NotFoundException('Organization not found');
    }
    return org;
  }

  /**
   * Creates an invitation for a member by email (`P1-S2-003`).
   */
  async inviteMember(orgId: string, createdBy: string, dto: IInviteMemberDto): Promise<Invitation> {
    await this.getOrgById(orgId);

    const token = generateSecureToken();
    const expiresAt = new Date(Date.now() + ORG_SERVICE_CONSTANTS.INVITATION_EXPIRY_DAYS * 24 * 60 * 60 * 1000);

    const invitation = await this.invitationModel.create({
      orgId,
      email: dto.email.toLowerCase().trim(),
      role: dto.role,
      token,
      expiresAt,
      isAccepted: false,
      createdBy,
    });

    logger.info({ orgId, email: dto.email }, 'Generated member invitation');
    return invitation;
  }

  /**
   * Accepts an invitation via token.
   */
  async acceptInvitation(token: string): Promise<Invitation> {
    const invitation = await this.invitationModel.findOne({ where: { token, isAccepted: false } });

    if (!invitation) {
      throw new NotFoundException('Invalid or already accepted invitation token');
    }

    if (new Date() > invitation.expiresAt) {
      throw new BadRequestException('Invitation link has expired');
    }

    await invitation.update({ isAccepted: true });
    logger.info({ orgId: invitation.orgId, email: invitation.email }, 'Invitation accepted');
    return invitation;
  }
}
