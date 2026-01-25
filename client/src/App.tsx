import { useState } from 'react';
import { AppProvider, useAppState } from './hooks/useAppState';
import Calendar from './components/Calendar/Calendar';
import ChoreForm from './components/ChoreForm/ChoreForm';
import Sidebar from './components/Sidebar/Sidebar';
import { Chore } from './types';

function AppContent() {
  const { state } = useAppState();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [editChore, setEditChore] = useState<Chore | null>(null);

  const handleAddChore = () => {
    setEditChore(null);
    setSelectedDate(new Date());
    setIsFormOpen(true);
  };

  const handleSelectSlot = (date: Date) => {
    setEditChore(null);
    setSelectedDate(date);
    setIsFormOpen(true);
  };

  const handleSelectEvent = (chore: Chore) => {
    setEditChore(chore);
    setSelectedDate(undefined);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditChore(null);
    setSelectedDate(undefined);
  };

  if (state.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto flex gap-6 h-[calc(100vh-48px)]">
        {/* Sidebar */}
        <Sidebar onAddChore={handleAddChore} />

        {/* Main Calendar Area */}
        <main className="flex-1 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
          {state.error && (
            <div className="bg-red-500 text-white px-4 py-2 text-sm">
              {state.error}
            </div>
          )}
          <div className="h-full p-4">
            <Calendar
              onSelectSlot={handleSelectSlot}
              onSelectEvent={handleSelectEvent}
            />
          </div>
        </main>
      </div>

      {/* Chore Form Modal */}
      <ChoreForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        initialDate={selectedDate}
        editChore={editChore}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
