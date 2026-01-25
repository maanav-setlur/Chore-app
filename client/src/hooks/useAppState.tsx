import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction, Chore, TeamMember, Category } from '../types';
import { choreApi, teamApi, categoryApi } from '../services/api';

const initialState: AppState = {
  chores: [],
  teamMembers: [],
  categories: [],
  selectedView: 'month',
  filterByMember: null,
  filterByCategory: null,
  loading: true,
  error: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CHORES':
      return { ...state, chores: action.payload };
    case 'ADD_CHORE':
      return { ...state, chores: [...state.chores, action.payload] };
    case 'UPDATE_CHORE':
      return {
        ...state,
        chores: state.chores.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case 'DELETE_CHORE':
      return {
        ...state,
        chores: state.chores.filter((c) => !c.id.startsWith(action.payload)),
      };
    case 'SET_TEAM_MEMBERS':
      return { ...state, teamMembers: action.payload };
    case 'ADD_TEAM_MEMBER':
      return { ...state, teamMembers: [...state.teamMembers, action.payload] };
    case 'DELETE_TEAM_MEMBER':
      return {
        ...state,
        teamMembers: state.teamMembers.filter((m) => m.id !== action.payload),
      };
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload };
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter((c) => c.id !== action.payload),
      };
    case 'SET_VIEW':
      return { ...state, selectedView: action.payload };
    case 'SET_MEMBER_FILTER':
      return { ...state, filterByMember: action.payload };
    case 'SET_CATEGORY_FILTER':
      return { ...state, filterByCategory: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  actions: {
    loadData: () => Promise<void>;
    loadChores: (start: Date, end: Date) => Promise<void>;
    addChore: (chore: Omit<Chore, 'id' | 'createdAt'>) => Promise<void>;
    updateChore: (id: string, chore: Partial<Chore>) => Promise<void>;
    deleteChore: (id: string) => Promise<void>;
    addTeamMember: (member: Omit<TeamMember, 'id'>) => Promise<void>;
    deleteTeamMember: (id: string) => Promise<void>;
    addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
    deleteCategory: (id: string) => Promise<void>;
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const loadData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const [teamMembers, categories] = await Promise.all([
        teamApi.getAll(),
        categoryApi.getAll(),
      ]);
      dispatch({ type: 'SET_TEAM_MEMBERS', payload: teamMembers });
      dispatch({ type: 'SET_CATEGORIES', payload: categories });
      dispatch({ type: 'SET_ERROR', payload: null });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load data' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const loadChores = async (start: Date, end: Date) => {
    try {
      const chores = await choreApi.getExpanded(
        start.toISOString(),
        end.toISOString()
      );
      dispatch({ type: 'SET_CHORES', payload: chores });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load chores' });
    }
  };

  const addChore = async (chore: Omit<Chore, 'id' | 'createdAt'>) => {
    try {
      const newChore = await choreApi.create(chore);
      dispatch({ type: 'ADD_CHORE', payload: newChore });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add chore' });
      throw error;
    }
  };

  const updateChore = async (id: string, chore: Partial<Chore>) => {
    try {
      const updated = await choreApi.update(id, chore);
      dispatch({ type: 'UPDATE_CHORE', payload: updated });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update chore' });
      throw error;
    }
  };

  const deleteChore = async (id: string) => {
    try {
      await choreApi.delete(id);
      dispatch({ type: 'DELETE_CHORE', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete chore' });
      throw error;
    }
  };

  const addTeamMember = async (member: Omit<TeamMember, 'id'>) => {
    try {
      const newMember = await teamApi.create(member);
      dispatch({ type: 'ADD_TEAM_MEMBER', payload: newMember });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add team member' });
      throw error;
    }
  };

  const deleteTeamMember = async (id: string) => {
    try {
      await teamApi.delete(id);
      dispatch({ type: 'DELETE_TEAM_MEMBER', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete team member' });
      throw error;
    }
  };

  const addCategory = async (category: Omit<Category, 'id'>) => {
    try {
      const newCategory = await categoryApi.create(category);
      dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add category' });
      throw error;
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await categoryApi.delete(id);
      dispatch({ type: 'DELETE_CATEGORY', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete category' });
      throw error;
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const value: AppContextValue = {
    state,
    dispatch,
    actions: {
      loadData,
      loadChores,
      addChore,
      updateChore,
      deleteChore,
      addTeamMember,
      deleteTeamMember,
      addCategory,
      deleteCategory,
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
}
