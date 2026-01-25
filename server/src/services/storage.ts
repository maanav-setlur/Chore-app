import { readFile, writeFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DATA_FILE = join(__dirname, '../../data/chores.json');

export interface Chore {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  assigneeId: string | null;
  date: string;
  recurrence: {
    type: 'none' | 'daily' | 'weekly' | 'monthly';
    interval?: number;
    endDate?: string;
  };
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  color: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface DataStore {
  chores: Chore[];
  teamMembers: TeamMember[];
  categories: Category[];
}

export async function readData(): Promise<DataStore> {
  try {
    const data = await readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // Return default data if file doesn't exist
    return {
      chores: [],
      teamMembers: [],
      categories: [],
    };
  }
}

export async function writeData(data: DataStore): Promise<void> {
  await writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Helper to expand recurring chores within a date range
export function expandRecurringChores(
  chores: Chore[],
  startDate: Date,
  endDate: Date
): Chore[] {
  const expanded: Chore[] = [];

  for (const chore of chores) {
    if (chore.recurrence.type === 'none') {
      // Non-recurring: include if within range
      const choreDate = new Date(chore.date);
      if (choreDate >= startDate && choreDate <= endDate) {
        expanded.push(chore);
      }
    } else {
      // Recurring: generate instances
      const instances = generateRecurringInstances(chore, startDate, endDate);
      expanded.push(...instances);
    }
  }

  return expanded;
}

function generateRecurringInstances(
  chore: Chore,
  rangeStart: Date,
  rangeEnd: Date
): Chore[] {
  const instances: Chore[] = [];
  const choreStartDate = new Date(chore.date);
  const choreEndDate = chore.recurrence.endDate
    ? new Date(chore.recurrence.endDate)
    : rangeEnd;
  const interval = chore.recurrence.interval || 1;

  let currentDate = new Date(choreStartDate);

  while (currentDate <= rangeEnd && currentDate <= choreEndDate) {
    if (currentDate >= rangeStart) {
      instances.push({
        ...chore,
        id: `${chore.id}_${currentDate.toISOString().split('T')[0]}`,
        date: currentDate.toISOString().split('T')[0],
      });
    }

    // Move to next occurrence
    switch (chore.recurrence.type) {
      case 'daily':
        currentDate = new Date(currentDate);
        currentDate.setDate(currentDate.getDate() + interval);
        break;
      case 'weekly':
        currentDate = new Date(currentDate);
        currentDate.setDate(currentDate.getDate() + 7 * interval);
        break;
      case 'monthly':
        currentDate = new Date(currentDate);
        currentDate.setMonth(currentDate.getMonth() + interval);
        break;
      default:
        return instances;
    }
  }

  return instances;
}
