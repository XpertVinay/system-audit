/**
 * @module modules/user/user.service
 * @description Business logic service for User Profiles & Preferences.
 */

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserProfile } from '../../database/models/user-profile.model';
import { createLogger } from '@systemaudit/shared-utils';

const logger = createLogger({ serviceName: 'user-service' });

export interface IUpdateProfileDto {
  readonly jobTitle?: string;
  readonly department?: string;
  readonly preferredLocale?: string;
  readonly timezone?: string;
  readonly notificationPreferences?: object;
}

@Injectable()
export class UserService {
  constructor(
    @InjectModel(UserProfile)
    private readonly profileModel: typeof UserProfile,
  ) {}

  /**
   * Retrieves user profile and preferences by userId.
   */
  async getProfile(userId: string): Promise<UserProfile> {
    let profile = await this.profileModel.findOne({ where: { userId } });
    if (!profile) {
      profile = await this.profileModel.create({
        userId,
        preferredLocale: 'en_US',
        timezone: 'UTC',
        notificationPreferences: { emailNotifications: true, securityAlerts: true },
      });
    }
    return profile;
  }

  /**
   * Updates user profile and preferences.
   */
  async updateProfile(userId: string, dto: IUpdateProfileDto): Promise<UserProfile> {
    let profile = await this.profileModel.findOne({ where: { userId } });
    if (!profile) {
      profile = await this.profileModel.create({ userId, ...dto });
    } else {
      await profile.update(dto);
    }
    logger.info({ userId }, 'Successfully updated user profile preferences');
    return profile;
  }
}
