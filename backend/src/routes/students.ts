import { Router, Request, Response } from 'express';
import { Student } from '../models/Student';
import { Order } from '../models/Order';

const router = Router();

function generateReferralCode(name: string): string {
  const prefix = name.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}${suffix}`;
}

// GET /students
router.get('/', async (_req: Request, res: Response) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch students', error });
  }
});

// GET /students/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const orders = await Order.find({ studentId: req.params.id })
      .sort({ createdAt: -1 });

    res.json({ success: true, data: { student, orders } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch student', error });
  }
});

// POST /students
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Name must be at least 2 characters' });
    }

    let referralCode = generateReferralCode(String(name).trim());
    // Ensure unique
    let exists = await Student.findOne({ referralCode });
    while (exists) {
      referralCode = generateReferralCode(String(name).trim());
      exists = await Student.findOne({ referralCode });
    }

    const student = new Student({ name: String(name).trim(), referralCode });
    await student.save();
    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to create student', error });
  }
});

export default router;
