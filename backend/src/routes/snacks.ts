import { Router, Request, Response } from 'express';
import { Snack } from '../models/Snack';

const router = Router();

// GET /snacks
router.get('/', async (_req: Request, res: Response) => {
  try {
    const snacks = await Snack.find({ available: true }).sort({ ordersCount: -1 });
    res.json({ success: true, data: snacks });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch snacks', error });
  }
});

// GET /snacks/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const snack = await Snack.findById(req.params.id);
    if (!snack) return res.status(404).json({ success: false, message: 'Snack not found' });
    res.json({ success: true, data: snack });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch snack', error });
  }
});

// POST /snacks
router.post('/', async (req: Request, res: Response) => {
  try {
    const snack = new Snack(req.body);
    await snack.save();
    res.status(201).json({ success: true, data: snack });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to create snack', error });
  }
});

export default router;
