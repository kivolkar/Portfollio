import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ExperienceDocument = Experience & Document;

@Schema({ timestamps: true })
export class Experience {
  @Prop({ required: true })
  role: string;

  @Prop({ required: true })
  organization: string;

  @Prop()
  startDate: string;

  @Prop()
  endDate: string;

  @Prop({ default: false })
  isCurrent: boolean;

  @Prop([String])
  responsibilities: string[];

  @Prop([String])
  achievements: string[];

  @Prop([String])
  technologies: string[];
}

export const ExperienceSchema = SchemaFactory.createForClass(Experience);
