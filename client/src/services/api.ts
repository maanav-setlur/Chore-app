import { Chore, TeamMember, Category } from '../types';

const API_BASE = '/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'An error occurred');
  }
  return response.json();
}

// Chore API
export const choreApi = {
  getAll: async (): Promise<Chore[]> => {
    const response = await fetch(`${API_BASE}/chores`);
    return handleResponse<Chore[]>(response);
  },

  getExpanded: async (startDate: string, endDate: string): Promise<Chore[]> => {
    const response = await fetch(
      `${API_BASE}/chores/expanded?start=${startDate}&end=${endDate}`
    );
    return handleResponse<Chore[]>(response);
  },

  create: async (chore: Omit<Chore, 'id' | 'createdAt'>): Promise<Chore> => {
    const response = await fetch(`${API_BASE}/chores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chore),
    });
    return handleResponse<Chore>(response);
  },

  update: async (id: string, chore: Partial<Chore>): Promise<Chore> => {
    const response = await fetch(`${API_BASE}/chores/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chore),
    });
    return handleResponse<Chore>(response);
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/chores/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete chore');
    }
  },
};

// Team Member API
export const teamApi = {
  getAll: async (): Promise<TeamMember[]> => {
    const response = await fetch(`${API_BASE}/team-members`);
    return handleResponse<TeamMember[]>(response);
  },

  create: async (member: Omit<TeamMember, 'id'>): Promise<TeamMember> => {
    const response = await fetch(`${API_BASE}/team-members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member),
    });
    return handleResponse<TeamMember>(response);
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/team-members/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete team member');
    }
  },
};

// Category API
export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await fetch(`${API_BASE}/categories`);
    return handleResponse<Category[]>(response);
  },

  create: async (category: Omit<Category, 'id'>): Promise<Category> => {
    const response = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(category),
    });
    return handleResponse<Category>(response);
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete category');
    }
  },
};
