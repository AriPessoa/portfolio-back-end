import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type ProfileDocument = Profile & Document;

@Schema()
export class Profile {
  @Prop()
  id: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  bio: string;

  @Prop([Object])
  stacksAdvanced: Object[];

  @Prop([Object])
  stacksBasics: Object[];
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);