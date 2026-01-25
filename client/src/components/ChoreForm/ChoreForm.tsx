import { useState, useEffect } from 'react';
import { useAppState } from '../../hooks/useAppState';
import { Chore } from '../../types';
import { format } from 'date-fns';

interface ChoreFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialDate?: Date;
  editChore?: Chore | null;
}

export default function ChoreForm({ isOpen, onClose, initialDate, editChore }: ChoreFormProps) {
  const { state, actions } = useAppState();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [recurrenceType, setRecurrenceType] = useState<'none' | 'daily' | 'weekly' | 'monthly'>('none');
  const [recurrenceInterval, setRecurrenceInterval] = useState(1);
  const [recurrenceEndDate, setRecurrenceEndDate] = useState('');
  const [saving, setSaving] = useState(false);

  // Initialize form when opening
  useEffect(() => {
    if (isOpen) {
      if (editChore) {
        setTitle(editChore.title);
        setDescription(editChore.description || '');
        setCategoryId(editChore.categoryId);
        setAssigneeId(editChore.assigneeId);
        setDate(editChore.date);
        setRecurrenceType(editChore.recurrence.type);
        setRecurrenceInterval(editChore.recurrence.interval || 1);
        setRecurrenceEndDate(editChore.recurrence.endDate || '');
      } else {
        setTitle('');
        setDescription('');
        setCategoryId(state.categories[0]?.id || '');
        setAssigneeId(null);
        setDate(initialDate ? format(initialDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'));
        setRecurrenceType('none');
        setRecurrenceInterval(1);
        setRecurrenceEndDate('');
      }
    }
  }, [isOpen, editChore, initialDate, state.categories]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !categoryId) return;

    setSaving(true);
    try {
      const choreData = {
        title: title.trim(),
        description: description.trim() || undefined,
        categoryId,
        assigneeId,
        date,
        recurrence: {
          type: recurrenceType,
          interval: recurrenceType !== 'none' ? recurrenceInterval : undefined,
          endDate: recurrenceType !== 'none' && recurrenceEndDate ? recurrenceEndDate : undefined,
        },
      };

      if (editChore) {
        await actions.updateChore(editChore.id, choreData);
      } else {
        await actions.addChore(choreData);
      }

      // Reload chores to see changes
      const start = new Date(date);
      start.setMonth(start.getMonth() - 1);
      const end = new Date(date);
      end.setMonth(end.getMonth() + 1);
      await actions.loadChores(start, end);

      onClose();
    } catch (error) {
      console.error('Failed to save chore:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!editChore) return;
    if (!confirm('Are you sure you want to delete this chore?')) return;

    setSaving(true);
    try {
      await actions.deleteChore(editChore.id);
      onClose();
    } catch (error) {
      console.error('Failed to delete chore:', error);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {editChore ? 'Edit Chore' : 'New Chore'}
            </h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <span className="text-gray-500 text-xl">&times;</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter chore title"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                rows={2}
                placeholder="Optional description"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              >
                {state.categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Assignee */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assign To
              </label>
              <select
                value={assigneeId || ''}
                onChange={(e) => setAssigneeId(e.target.value || null)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Unassigned</option>
                {state.teamMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Recurrence */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Repeat
              </label>
              <select
                value={recurrenceType}
                onChange={(e) => setRecurrenceType(e.target.value as typeof recurrenceType)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="none">No repeat</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            {/* Recurrence options */}
            {recurrenceType !== 'none' && (
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Every
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={recurrenceInterval}
                      onChange={(e) => setRecurrenceInterval(parseInt(e.target.value) || 1)}
                      className="w-20 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <span className="text-gray-600">
                      {recurrenceType === 'daily' && (recurrenceInterval === 1 ? 'day' : 'days')}
                      {recurrenceType === 'weekly' && (recurrenceInterval === 1 ? 'week' : 'weeks')}
                      {recurrenceType === 'monthly' && (recurrenceInterval === 1 ? 'month' : 'months')}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date (optional)
                  </label>
                  <input
                    type="date"
                    value={recurrenceEndDate}
                    onChange={(e) => setRecurrenceEndDate(e.target.value)}
                    min={date}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              {editChore && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={saving}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
                >
                  Delete
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || !title.trim() || !categoryId}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50"
              >
                {saving ? 'Saving...' : editChore ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
