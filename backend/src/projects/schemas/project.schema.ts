import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectDocument = Project & Document;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  shortDescription: string;

  @Prop()
  longDescription: string;

  @Prop([String])
  technologies: string[];

  @Prop()
  githubUrl: string;

  @Prop()
  liveUrl: string;

  @Prop()
  thumbnail: string;

  @Prop([String])
  screenshots: string[];

  @Prop({ default: false })
  featured: boolean;

  @Prop({ default: 'Published' })
  status: string;

  @Prop({ type: Object })
  deepDiveContent: {
    overview?: string;
    features?: string;
    architecture?: string;
    challenges?: string;
    solutions?: string;
  };
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
