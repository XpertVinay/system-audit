/**
 * @module ProjectService
 * @description Core service for Project entity CRUD with strict multi-tenant isolation.
 */

import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ProjectModel } from '../../database/models/project.model';
import { TargetModel } from '../../database/models/target.model';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { createSlug } from '@systemaudit/shared-utils';

@Injectable()
export class ProjectService {
  constructor(
    @InjectModel(ProjectModel)
    private readonly projectModel: typeof ProjectModel,
  ) {}

  async create(dto: CreateProjectDto): Promise<ProjectModel> {
    const slug = createSlug(dto.name);

    const existing = await this.projectModel.findOne({ where: { slug } });
    if (existing) {
      throw new ConflictException(`Project with slug '${slug}' already exists`);
    }

    const project = await this.projectModel.create({
      orgId: dto.orgId,
      name: dto.name,
      slug,
      description: dto.description || null,
      environment: dto.environment || 'prod',
      isActive: true,
    });

    return this.projectModel.findByPk(project.id, { include: [TargetModel] }) as Promise<ProjectModel>;
  }

  async findAllByOrg(orgId: string): Promise<ProjectModel[]> {
    return this.projectModel.findAll({
      where: { orgId, isActive: true },
      include: [TargetModel],
      order: [['createdAt', 'DESC']],
    });
  }

  async findByIdAndOrg(id: string, orgId: string): Promise<ProjectModel> {
    const project = await this.projectModel.findOne({
      where: { id, orgId },
      include: [TargetModel],
    });

    if (!project) {
      throw new NotFoundException(`Project ID ${id} not found in this organization`);
    }
    return project;
  }

  async update(id: string, orgId: string, dto: UpdateProjectDto): Promise<ProjectModel> {
    const project = await this.findByIdAndOrg(id, orgId);

    if (dto.name) {
      project.name = dto.name;
      project.slug = createSlug(dto.name);
    }
    if (dto.description !== undefined) {
      project.description = dto.description;
    }
    if (dto.environment) {
      project.environment = dto.environment;
    }
    if (dto.isActive !== undefined) {
      project.isActive = dto.isActive;
    }

    await project.save();
    return this.findByIdAndOrg(id, orgId);
  }

  async remove(id: string, orgId: string): Promise<void> {
    const project = await this.findByIdAndOrg(id, orgId);
    project.isActive = false;
    await project.save();
  }
}
