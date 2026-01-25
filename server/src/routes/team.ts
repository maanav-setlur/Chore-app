import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData, TeamMember } from '../services/storage.js';

const router = Router();

// Get all team members
router.get('/', async (_req: Request, res: Response) => {
  try {
    const data = await readData();
    res.json(data.teamMembers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read team members' });
  }
});

// Create a new team member
router.post('/', async (req: Request, res: Response) => {
  try {
    const data = await readData();
    const newMember: TeamMember = {
      ...req.body,
      id: uuidv4(),
    };

    data.teamMembers.push(newMember);
    await writeData(data);

    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create team member' });
  }
});

// Delete a team member
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await readData();

    const index = data.teamMembers.findIndex((m) => m.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Team member not found' });
    }

    // Also unassign this member from all chores
    data.chores = data.chores.map((chore) =>
      chore.assigneeId === id ? { ...chore, assigneeId: null } : chore
    );

    data.teamMembers.splice(index, 1);
    await writeData(data);

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete team member' });
  }
});

export default router;
