import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData, expandRecurringChores, Chore } from '../services/storage.js';

const router = Router();

// Get all chores (raw, not expanded)
router.get('/', async (_req: Request, res: Response) => {
  try {
    const data = await readData();
    res.json(data.chores);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read chores' });
  }
});

// Get expanded chores for a date range (for calendar display)
router.get('/expanded', async (req: Request, res: Response) => {
  try {
    const { start, end } = req.query;
    if (!start || !end) {
      return res.status(400).json({ error: 'Start and end dates are required' });
    }

    const data = await readData();
    const startDate = new Date(start as string);
    const endDate = new Date(end as string);

    const expanded = expandRecurringChores(data.chores, startDate, endDate);
    res.json(expanded);
  } catch (error) {
    res.status(500).json({ error: 'Failed to expand chores' });
  }
});

// Create a new chore
router.post('/', async (req: Request, res: Response) => {
  try {
    const data = await readData();
    const newChore: Chore = {
      ...req.body,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };

    data.chores.push(newChore);
    await writeData(data);

    res.status(201).json(newChore);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create chore' });
  }
});

// Update a chore
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await readData();

    // Handle both regular IDs and expanded recurring IDs
    const baseId = id.includes('_') ? id.split('_')[0] : id;
    const index = data.chores.findIndex((c) => c.id === baseId);

    if (index === -1) {
      return res.status(404).json({ error: 'Chore not found' });
    }

    data.chores[index] = { ...data.chores[index], ...req.body, id: baseId };
    await writeData(data);

    res.json(data.chores[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update chore' });
  }
});

// Delete a chore
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await readData();

    // Handle both regular IDs and expanded recurring IDs
    const baseId = id.includes('_') ? id.split('_')[0] : id;
    const index = data.chores.findIndex((c) => c.id === baseId);

    if (index === -1) {
      return res.status(404).json({ error: 'Chore not found' });
    }

    data.chores.splice(index, 1);
    await writeData(data);

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete chore' });
  }
});

export default router;
