import { useCallback, useEffect, useMemo, useState } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer, View } from 'react-big-calendar';
import {
  format,
  parse,
  startOfWeek,
  getDay,
  startOfMonth,
  endOfMonth,
  addMonths,
  subMonths,
} from 'date-fns';
import { enUS } from 'date-fns/locale';
import { useAppState } from '../../hooks/useAppState';
import { CalendarEvent, Chore } from '../../types';

const locales = { 'en-US': enUS };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface CalendarProps {
  onSelectSlot: (date: Date) => void;
  onSelectEvent: (chore: Chore) => void;
}

export default function Calendar({ onSelectSlot, onSelectEvent }: CalendarProps) {
  const { state, dispatch, actions } = useAppState();
  const [currentDate, setCurrentDate] = useState(new Date());

  // Load chores when date range changes
  useEffect(() => {
    const start = subMonths(startOfMonth(currentDate), 1);
    const end = addMonths(endOfMonth(currentDate), 1);
    actions.loadChores(start, end);
  }, [currentDate]);

  // Convert chores to calendar events
  const events: CalendarEvent[] = useMemo(() => {
    let filteredChores = state.chores;

    // Apply member filter
    if (state.filterByMember) {
      filteredChores = filteredChores.filter(
        (c) => c.assigneeId === state.filterByMember
      );
    }

    // Apply category filter
    if (state.filterByCategory) {
      filteredChores = filteredChores.filter(
        (c) => c.categoryId === state.filterByCategory
      );
    }

    return filteredChores.map((chore) => {
      const category = state.categories.find((c) => c.id === chore.categoryId);
      const assignee = state.teamMembers.find((m) => m.id === chore.assigneeId);
      const choreDate = new Date(chore.date);

      return {
        id: chore.id,
        choreId: chore.id,
        title: chore.title,
        start: choreDate,
        end: choreDate,
        color: category?.color || '#6b7280',
        assignee,
        category,
        isRecurring: chore.recurrence.type !== 'none',
      };
    });
  }, [state.chores, state.categories, state.teamMembers, state.filterByMember, state.filterByCategory]);

  const handleSelectSlot = useCallback(
    ({ start }: { start: Date }) => {
      onSelectSlot(start);
    },
    [onSelectSlot]
  );

  const handleSelectEvent = useCallback(
    (event: CalendarEvent) => {
      const chore = state.chores.find((c) => c.id === event.choreId);
      if (chore) {
        onSelectEvent(chore);
      }
    },
    [state.chores, onSelectEvent]
  );

  const handleNavigate = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);

  const handleViewChange = useCallback(
    (view: View) => {
      dispatch({ type: 'SET_VIEW', payload: view as 'month' | 'week' | 'day' });
    },
    [dispatch]
  );

  // Custom event styling
  const eventStyleGetter = useCallback((event: CalendarEvent) => {
    return {
      style: {
        backgroundColor: event.color,
        borderRadius: '6px',
        opacity: 0.9,
        color: 'white',
        border: 'none',
        display: 'block',
        fontWeight: 500,
      },
    };
  }, []);

  // Custom event component
  const EventComponent = useCallback(
    ({ event }: { event: CalendarEvent }) => (
      <div className="flex items-center gap-1 px-1 truncate">
        {event.isRecurring && (
          <span className="text-xs opacity-75">🔄</span>
        )}
        <span className="truncate">{event.title}</span>
        {event.assignee && (
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ml-auto flex-shrink-0"
            style={{ backgroundColor: event.assignee.color }}
          >
            {event.assignee.name.charAt(0)}
          </span>
        )}
      </div>
    ),
    []
  );

  return (
    <div className="h-full">
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        view={state.selectedView}
        onView={handleViewChange}
        date={currentDate}
        onNavigate={handleNavigate}
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        eventPropGetter={eventStyleGetter}
        components={{
          event: EventComponent,
        }}
        views={['month', 'week', 'day']}
        style={{ height: '100%' }}
      />
    </div>
  );
}
