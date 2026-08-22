import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SkillDocument = Skill & Document;

@Schema({ timestamps: true })
export class Skill {
  @Prop({ required: true })
  name: string;

  @Prop()
  category: string;

  @Prop()
  icon: string;

  @Prop({ min: 0, max: 100 })
  proficiency: number;

  @Prop({ default: 0 })
  displayOrder: number;

  @Prop({ default: false })
  featured: boolean;
}

export const SkillSchema = SchemaFactory.createForClass(Skill);
