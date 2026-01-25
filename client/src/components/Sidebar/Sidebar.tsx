import { useState } from 'react';
import { useAppState } from '../../hooks/useAppState';
import TeamManager from '../TeamManager/TeamManager';
import CategoryManager from '../CategoryManager/CategoryManager';

interface SidebarProps {
  onAddChore: () => void;
}

export default function Sidebar({ onAddChore }: SidebarProps) {
  const { state, dispatch } = useAppState();
  const [showTeamManager, setShowTeamManager] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);

  return (
    <>
      <aside className="w-72 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 flex flex-col gap-6">
        {/* Logo/Title */}
        <div className="text-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Office Chores
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage your team tasks</p>
        </div>

        {/* Add Chore Button */}
        <button
          onClick={onAddChore}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          + Add New Chore
        </button>

        {/* View Toggle */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-2">View</h3>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {(['month', 'week', 'day'] as const).map((view) => (
              <button
                key={view}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: view })}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                  state.selectedView === view
                    ? 'bg-white shadow text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Team Member Filter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-2">
            Filter by Team Member
          </h3>
          <div className="space-y-1">
            <button
              onClick={() => dispatch({ type: 'SET_MEMBER_FILTER', payload: null })}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                state.filterByMember === null
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All Members
            </button>
            {state.teamMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => dispatch({ type: 'SET_MEMBER_FILTER', payload: member.id })}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                  state.filterByMember === member.id
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: member.color }}
                />
                {member.name}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-2">
            Filter by Category
          </h3>
          <div className="space-y-1">
            <button
              onClick={() => dispatch({ type: 'SET_CATEGORY_FILTER', payload: null })}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                state.filterByCategory === null
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All Categories
            </button>
            {state.categories.map((category) => (
              <button
                key={category.id}
                onClick={() => dispatch({ type: 'SET_CATEGORY_FILTER', payload: category.id })}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                  state.filterByCategory === category.id
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Management Section */}
        <div className="mt-auto border-t border-gray-200 pt-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Manage</h3>
          <div className="space-y-2">
            <button
              onClick={() => setShowTeamManager(true)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <span>👥</span>
              Team Members
            </button>
            <button
              onClick={() => setShowCategoryManager(true)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <span>🏷️</span>
              Categories
            </button>
          </div>
        </div>
      </aside>

      {/* Modals */}
      <TeamManager isOpen={showTeamManager} onClose={() => setShowTeamManager(false)} />
      <CategoryManager isOpen={showCategoryManager} onClose={() => setShowCategoryManager(false)} />
    </>
  );
}
