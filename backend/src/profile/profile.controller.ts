import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  createOrUpdateForm(@Body() createProfileDto: CreateProfileDto) {
    return this.profileService.createOrUpdate(createProfileDto as any); 
  }

  @Get()
  findOne() {
    return this.profileService.findOne();
  }

  @UseGuards(JwtAuthGuard)
  @Patch()
  update(@Body() updateProfileDto: UpdateProfileDto) {
    return this.profileService.createOrUpdate(updateProfileDto as any);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profileService.remove(id);
  }
}
