import { Controller, Get, Post, Body, Delete, Param, Put, Patch } from '@nestjs/common';
import { ProfileService } from './profile.service';

@Controller('profile') // A rota será http://localhost:3000/profile
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post()
  create(@Body() createProfileDto: any) {
    return this.profileService.create(createProfileDto);
  }

  @Get()
  findOne() {
    return this.profileService.findOne();
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profileService.remove(id);
  }

  @Patch(':id')
  edit(@Param('id') id: string, @Body() createProfileDto: any) {
    return this.profileService.edit(id, createProfileDto);
  }
}