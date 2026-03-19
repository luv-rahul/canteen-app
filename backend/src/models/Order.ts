import mongoose, { Document, Schema } from 'mongoose';

export interface IOrder extends Document {
  studentId: mongoose.Types.ObjectId;
  snackId: mongoose.Types.ObjectId;
  snackName: string;
  snackEmoji: string;
  quantity: number;
  pricePerUnit: number;
  payableAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    snackId: { type: Schema.Types.ObjectId, ref: 'Snack', required: true },
    snackName: { type: String, required: true },
    snackEmoji: { type: String, default: '🍔' },
    quantity: { type: Number, required: true, min: 1, max: 5 },
    pricePerUnit: { type: Number, required: true },
    payableAmount: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Order = mongoose.model<IOrder>('Order', OrderSchema);
