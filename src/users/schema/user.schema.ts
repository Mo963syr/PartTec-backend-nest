import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop()
  companyName?: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ type: String ,required: true, select: false })
  password: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ type: [String], default: [] })
  prands: string[];

  @Prop({
    enum: ['user', 'seller', 'worker', 'delivery', 'mechanic'],
    default: 'user',
  })
  role: string;

  @Prop({ default: 'دمشق' })
  province: string;

  @Prop({
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number],
      required: false,
    },
  })
  location?: {
    type: string;
    coordinates: number[];
  };
}

export const UserSchema = SchemaFactory.createForClass(User);
