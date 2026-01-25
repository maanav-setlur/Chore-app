import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData, Category } from '../services/storage.js';

const router = Router();

// Get all categories
router.get('/', async (_req: Request, res: Response) => {
  try {
    const data = await readData();
    res.json(data.categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read categories' });
  }
});

// Create a new category
router.post('/', async (req: Request, res: Response) => {
  try {
    const data = await readData();
    const newCategory: Category = {
      ...req.body,
      id: uuidv4(),
    };

    data.categories.push(newCategory);
    await writeData(data);

    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category' });
  }
});

// Delete a category
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await readData();

    const index = data.categories.findIndex((c) => c.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Don't allow deletion if category is in use
    const inUse = data.chores.some((chore) => chore.categoryId === id);
    if (inUse) {
      return res.status(400).json({
        error: 'Cannot delete category that is in use by chores'
      });
    }

    data.categories.splice(index, 1);
    await writeData(data);

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

export default router;
