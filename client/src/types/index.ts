export interface Chore {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  assigneeId: string | null;
  date: string; // ISO date string
  recurrence: {
    type: 'none' | 'daily' | 'weekly' | 'monthly';
    interval?: number; // e.g., every 2 weeks
    endDate?: string;
  };
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  color: string; // For calendar display
}

export interface Category {
  id: string;
  name: string;
  color: string; // Background color on calendar
}

export interface CalendarEvent {
  id: string;
  choreId: string;
  title: string;
  start: Date;
  end: Date;
  color: string;
  assignee?: TeamMember;
  category?: Category;
  isRecurring: boolean;
}

export interface AppState {
  chores: Chore[];
  teamMembers: TeamMember[];
  categories: Category[];
  selectedView: 'month' | 'week' | 'day';
  filterByMember: string | null;
  filterByCategory: string | null;
  loading: boolean;
  error: string | null;
}

export type AppAction =
  | { type: 'SET_CHORES'; payload: Chore[] }
  | { type: 'ADD_CHORE'; payload: Chore }
  | { type: 'UPDATE_CHORE'; payload: Chore }
  | { type: 'DELETE_CHORE'; payload: string }
  | { type: 'SET_TEAM_MEMBERS'; payload: TeamMember[] }
  | { type: 'ADD_TEAM_MEMBER'; payload: TeamMember }
  | { type: 'DELETE_TEAM_MEMBER'; payload: string }
  | { type: 'SET_CATEGORIES'; payload: Category[] }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'SET_VIEW'; payload: 'month' | 'week' | 'day' }
  | { type: 'SET_MEMBER_FILTER'; payload: string | null }
  | { type: 'SET_CATEGORY_FILTER'; payload: string | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };
