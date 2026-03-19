import mongoose, { Document, Schema } from 'mongoose';

export interface ISnack extends Document {
  name: string;
  price: number;
  ordersCount: number;
  emoji: string;
  category: string;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SnackSchema = new Schema<ISnack>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    ordersCount: { type: Number, default: 0 },
    emoji: { type: String, default: '🍔' },
    category: { type: String, default: 'Snack' },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Snack = mongoose.model<ISnack>('Snack', SnackSchema);
