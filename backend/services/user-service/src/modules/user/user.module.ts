/**
 * @module modules/user/user.module
 * @description NestJS module for User profile management.
 */

import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { UserProfile } from '../../database/models/user-profile.model';

@Module({
  imports: [SequelizeModule.forFeature([UserProfile])],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
