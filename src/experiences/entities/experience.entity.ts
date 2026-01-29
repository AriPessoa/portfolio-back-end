import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// Isso permite que o TypeScript entenda que este objeto é um documento do MongoDB
export type ExperienceDocument = Experience & Document;

@Schema()
export class Experience {
  @Prop()
  id: string;

  @Prop()
  order: number;

  @Prop({ required: true })
  description: string;

  @Prop([String]) // Define que techs é uma lista de textos
  titles: string[];

  @Prop()
  yearStart: string;

  @Prop()
  yearEnd: string;
}

// Cria o esquema que o Mongoose usará para criar a coleção no banco
export const ExperienceSchema = SchemaFactory.createForClass(Experience);