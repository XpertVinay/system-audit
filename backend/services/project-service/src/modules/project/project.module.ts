import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProjectModel } from '../../database/models/project.model';
import { TargetModel } from '../../database/models/target.model';
import { ProjectService } from './project.service';
import { ProjectController } from './project.controller';

@Module({
  imports: [SequelizeModule.forFeature([ProjectModel, TargetModel])],
  providers: [ProjectService],
  controllers: [ProjectController],
  exports: [ProjectService],
})
export class ProjectModule {}
