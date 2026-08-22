import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Project, ProjectDocument } from './schemas/project.schema';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
  ) {}

  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    const createdProject = new this.projectModel(createProjectDto);
    return createdProject.save();
  }

  async findAll(featuredOnly: boolean = false): Promise<Project[]> {
    const query = featuredOnly ? { featured: true } : {};
    return this.projectModel.find(query).exec();
  }

  async findOne(slug: string): Promise<Project> {
    const project = await this.projectModel.findOne({ slug }).exec();
    if (!project) throw new NotFoundException(`Project with slug ${slug} not found`);
    return project;
  }

  async update(slug: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const updatedProject = await this.projectModel
      .findOneAndUpdate({ slug }, updateProjectDto, { new: true })
      .exec();
    if (!updatedProject) throw new NotFoundException(`Project with slug ${slug} not found`);
    return updatedProject;
  }

  async remove(slug: string): Promise<Project> {
    const deletedProject = await this.projectModel.findOneAndDelete({ slug }).exec();
    if (!deletedProject) throw new NotFoundException(`Project with slug ${slug} not found`);
    return deletedProject;
  }
}
