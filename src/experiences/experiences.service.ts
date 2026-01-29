import { Injectable } from '@nestjs/common';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Experience, ExperienceDocument } from './entities/experience.entity';

@Injectable()
export class ExperiencesService {
  constructor(    
    @InjectModel(Experience.name) private experienceModel: Model<ExperienceDocument>,
  ) { }

  async create(createExperienceDto: any): Promise<Experience> {
    const newExperience = new this.experienceModel(createExperienceDto);
    return newExperience.save();
  }

  async createMany(createExperienceDto: any[]): Promise<Experience[]> {
    return this.experienceModel.insertMany(createExperienceDto).then(docs => docs.map(doc => doc.toObject() as Experience));
  }

  // Deletar a experiência
  async remove(id: string): Promise<any> {
    return this.experienceModel.findByIdAndDelete(id).exec();
  }


  async edit(id: string, createExperienceDto: any): Promise<Experience | null> {
    return this.experienceModel
      .findByIdAndUpdate(id, createExperienceDto, { new: true })
      .exec();
  }

  // Buscar a experiência (retornamos apenas o primeiro, já que você só tem uma)
  async list(): Promise<Experience[]> {
    const experiences = await this.experienceModel.find().exec();
    return experiences;
  }
}
