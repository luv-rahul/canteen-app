import { Router, Request, Response } from 'express';
import { Order } from '../models/Order';
import { Student } from '../models/Student';
import { Snack } from '../models/Snack';

const router = Router();

// GET /orders
router.get('/', async (_req: Request, res: Response) => {
  try {
    const orders = await Order.find()
      .populate('studentId', 'name referralCode')
      .populate('snackId', 'name emoji price')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch orders', error });
  }
});

// POST /orders
router.post('/', async (req: Request, res: Response) => {
  try {
    const { studentId, snackId, quantity } = req.body;

    if (!studentId || !snackId || !quantity) {
      return res.status(400).json({ success: false, message: 'studentId, snackId, and quantity are required' });
    }
    const qty = Number(quantity);
    if (isNaN(qty) || qty < 1 || qty > 5) {
      return res.status(400).json({ success: false, message: 'Quantity must be between 1 and 5' });
    }

    const [student, snack] = await Promise.all([
      Student.findById(studentId),
      Snack.findById(snackId),
    ]);

    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    if (!snack) return res.status(404).json({ success: false, message: 'Snack not found' });
    if (!snack.available) return res.status(400).json({ success: false, message: 'Snack is not available' });

    const payableAmount = snack.price * qty;

    const order = new Order({
      studentId,
      snackId,
      snackName: snack.name,
      snackEmoji: snack.emoji,
      quantity: qty,
      pricePerUnit: snack.price,
      payableAmount,
    });

    await order.save();

    await Promise.all([
      Snack.findByIdAndUpdate(snackId, { $inc: { ordersCount: qty } }),
      Student.findByIdAndUpdate(studentId, { $inc: { totalSpent: payableAmount } }),
    ]);

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to place order', error });
  }
});

export default router;
