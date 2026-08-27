/**
 * @module modules/org/org.module
 * @description NestJS module for Organization management.
 */

import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { OrgController } from './org.controller';
import { OrgService } from './org.service';
import { Organization } from '../../database/models/organization.model';
import { Invitation } from '../../database/models/invitation.model';

@Module({
  imports: [SequelizeModule.forFeature([Organization, Invitation])],
  controllers: [OrgController],
  providers: [OrgService],
  exports: [OrgService],
})
export class OrgModule {}
