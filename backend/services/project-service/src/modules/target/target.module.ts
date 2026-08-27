import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TargetModel } from '../../database/models/target.model';
import { TargetService } from './target.service';
import { TargetController } from './target.controller';

@Module({
  imports: [SequelizeModule.forFeature([TargetModel])],
  providers: [TargetService],
  controllers: [TargetController],
  exports: [TargetService],
})
export class TargetModule {}
