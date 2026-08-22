import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProfileDocument = Profile & Document;

@Schema({ timestamps: true })
export class Profile {
  @Prop({ required: true })
  name: string;

  @Prop()
  headline: string;

  @Prop()
  bio: string;

  @Prop([String])
  specializations: string[];

  @Prop([String])
  currentFocus: string[];

  @Prop()
  futureGoals: string;

  @Prop()
  profileImage: string;

  @Prop()
  resumeUrl: string;

  @Prop({ type: [{ platform: String, url: String }] })
  socialLinks: { platform: string; url: string }[];
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
