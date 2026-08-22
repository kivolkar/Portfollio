import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile, ProfileDocument } from './schemas/profile.schema';

@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Profile.name) private profileModel: Model<ProfileDocument>,
  ) {}

  async create(createProfileDto: CreateProfileDto): Promise<Profile> {
    const total = await this.profileModel.countDocuments();
    if (total > 0) throw new BadRequestException('A profile already exists. Please update it instead.');
    
    const createdProfile = new this.profileModel(createProfileDto);
    return createdProfile.save();
  }

  async findOne(): Promise<Profile> {
    const profile = await this.profileModel.findOne().exec();
    // Return empty if not found so the frontend doesn't crash on initial load before admin enters data
    return profile || {} as Profile;
  }

  async update(updateProfileDto: UpdateProfileDto): Promise<Profile> {
    const profile = await this.profileModel.findOne().exec();
    if (!profile) {
      const newProfile = new this.profileModel(updateProfileDto);
      return newProfile.save();
    }
    
    const updated = await this.profileModel
      .findByIdAndUpdate(profile._id, updateProfileDto, { new: true })
      .exec();
    return updated as Profile;
  }
}
