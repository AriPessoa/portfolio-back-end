import { InjectModel } from '@nestjs/mongoose';
import { Profile, ProfileDocument } from './entities/profile.entity';
import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';

@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Profile.name) private profileModel: Model<ProfileDocument>,
  ) { }

  // Criar ou atualizar o perfil
  async create(createProfileDto: any): Promise<Profile> {
    const newProfile = new this.profileModel(createProfileDto);
    return newProfile.save();
  }

  // Buscar o perfil (retornamos apenas o primeiro, já que você só tem um)
  async findOne(): Promise<Profile> {
    const profiles = await this.profileModel.find().exec();
    return profiles[0];
  }

  // Deletar o perfil
  async remove(id: string): Promise<any> {
    return this.profileModel.findByIdAndDelete(id).exec();
  }


  async edit(id: string, createProfileDto: any): Promise<Profile | null> {
    return this.profileModel
      .findByIdAndUpdate(id, createProfileDto, { new: true })
      .exec();
  }
}