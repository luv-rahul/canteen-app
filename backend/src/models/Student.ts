import mongoose, { Document, Schema } from 'mongoose';

export interface IStudent extends Document {
  name: string;
  referralCode: string;
  totalSpent: number;
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true, trim: true },
    referralCode: { type: String, required: true, unique: true, uppercase: true },
    totalSpent: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Student = mongoose.model<IStudent>('Student', StudentSchema);
