import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

// Setup the localizer with moment
const localizer = momentLocalizer(moment);

// Sample events data
const events = [
  {
    id: 1,
    title: 'Math Class',
    start: new Date(2025, 8, 21, 9, 0), // September is 8 (0-indexed)
    end: new Date(2025, 8, 21, 10, 30),
    resource: 'Room 101',
  },
  {
    id: 2,
    title: 'Science Fair',
    start: new Date(2025, 8, 22, 11, 0),
    end: new Date(2025, 8, 22, 15, 0),
    resource: 'Auditorium',
  },
  {
    id: 3,
    title: 'Parent-Teacher Meeting',
    start: new Date(2025, 8, 23, 14, 0),
    end: new Date(2025, 8, 23, 16, 0),
    resource: 'Staff Room',
  },
];

const EventCalendar = () => {
  // Custom event style
  const eventStyleGetter = (event) => {
    let backgroundColor = '#3174ad';
    let style = {
      backgroundColor,
      borderRadius: '4px',
      opacity: 0.8,
      color: 'white',
      border: '0px',
      display: 'block',
    };
    return {
      style
    };
  };

  return (
    <div className="h-[500px] w-full">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        eventPropGetter={eventStyleGetter}
        defaultView="month"
        views={['month', 'week', 'day', 'agenda']}
        popup
        selectable
        onSelectEvent={event => alert(`Event: ${event.title}\nLocation: ${event.resource}`)}
        components={{
          event: ({ event }) => (
            <div className="p-1">
              <div className="font-medium text-sm">{event.title}</div>
              <div className="text-xs">{moment(event.start).format('h:mm A')} - {moment(event.end).format('h:mm A')}</div>
              <div className="text-xs">{event.resource}</div>
            </div>
          ),
        }}
      />
    </div>
  );
};

export default EventCalendar;