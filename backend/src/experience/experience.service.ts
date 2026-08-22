import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { Experience, ExperienceDocument } from './schemas/experience.schema';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectModel(Experience.name) private expModel: Model<ExperienceDocument>,
  ) {}

  async create(createExperienceDto: CreateExperienceDto): Promise<Experience> {
    const createdExp = new this.expModel(createExperienceDto);
    return createdExp.save();
  }

  async findAll(): Promise<Experience[]> {
    // Return sorted by most recent first in string format or assume creation order for now
    return this.expModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Experience> {
    const exp = await this.expModel.findById(id).exec();
    if (!exp) throw new NotFoundException(`Experience with ID ${id} not found`);
    return exp;
  }

  async update(id: string, updateExperienceDto: UpdateExperienceDto): Promise<Experience> {
    const updatedExp = await this.expModel
      .findByIdAndUpdate(id, updateExperienceDto, { new: true })
      .exec();
    if (!updatedExp) throw new NotFoundException(`Experience with ID ${id} not found`);
    return updatedExp;
  }

  async remove(id: string): Promise<Experience> {
    const deletedExp = await this.expModel.findByIdAndDelete(id).exec();
    if (!deletedExp) throw new NotFoundException(`Experience with ID ${id} not found`);
    return deletedExp;
  }
}
