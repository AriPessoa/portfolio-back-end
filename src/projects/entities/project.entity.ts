import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// Isso permite que o TypeScript entenda que este objeto é um documento do MongoDB
export type ProjectDocument = Project & Document;

@Schema()
export class Project {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop([String]) // Define que techs é uma lista de textos
  techs: string[];

  @Prop()
  repoUrl: string;

  @Prop()
  deployUrl: string;

  @Prop()
  imageUrl: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

// Cria o esquema que o Mongoose usará para criar a coleção no banco
export const ProjectSchema = SchemaFactory.createForClass(Project);