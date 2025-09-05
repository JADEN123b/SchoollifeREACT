import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiPlus, FiCalendar, FiClock, FiMapPin, FiChevronRight, FiUsers } from 'react-icons/fi';
import { format, isSameDay, isToday, isTomorrow, isThisWeek, parseISO } from 'date-fns';

// Sample events data
const sampleEvents = [
  {
    id: 1,
    title: 'Back to School Assembly',
    description: 'Welcome back students! Join us for an exciting start to the new academic year.',
    date: '2025-09-10',
    startTime: '09:00',
    endTime: '10:30',
    location: 'School Auditorium',
    maxAttendees: 500,
    attendees: 320,
    type: 'school'
  },
  {
    id: 2,
    title: 'Science Fair',
    description: 'Annual science fair showcasing student projects and experiments.',
    date: '2025-09-15',
    startTime: '10:00',
    endTime: '15:00',
    location: 'Science Building',
    maxAttendees: 200,
    attendees: 150,
    type: 'academic'
  },
  {
    id: 3,
    title: 'Parent-Teacher Conference',
    description: 'Meet with your teachers to discuss academic progress.',
    date: '2025-09-20',
    startTime: '14:00',
    endTime: '18:00',
    location: 'Main Building',
    maxAttendees: 100,
    attendees: 85,
    type: 'meeting'
  },
  {
    id: 4,
    title: 'Sports Day',
    description: 'Annual inter-house sports competition.',
    date: '2025-09-25',
    startTime: '08:00',
    endTime: '16:00',
    location: 'Sports Field',
    maxAttendees: 300,
    attendees: 275,
    type: 'sports'
  },
  {
    id: 5,
    title: 'Music Concert',
    description: 'An evening of music performed by our talented students.',
    date: '2025-10-05',
    startTime: '18:00',
    endTime: '20:30',
    location: 'Auditorium',
    maxAttendees: 400,
    attendees: 380,
    type: 'arts'
  }
];

// Generate calendar days
const generateCalendarDays = () => {
  const today = new Date();
  const days = [];
  
  // Start from the first day of the current week (Sunday)
  const firstDay = new Date(today);
  firstDay.setDate(today.getDate() - today.getDay());
  
  // Generate 42 days (6 weeks) for the calendar
  for (let i = 0; i < 42; i++) {
    const date = new Date(firstDay);
    date.setDate(firstDay.getDate() + i);
    days.push(date);
  }
  
  return days;
};

const Events = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarDays, setCalendarDays] = useState(generateCalendarDays());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Filter events based on active tab
  const getFilteredEvents = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return sampleEvents.filter(event => {
      const eventDate = new Date(event.date);
      if (activeTab === 'upcoming') {
        return eventDate >= today;
      } else {
        return eventDate < today;
      }
    }).sort((a, b) => new Date(a.date) - new Date(b.date));
  };
  
  const filteredEvents = getFilteredEvents();
  
  // Get events for the selected date
  const getEventsForDate = (date) => {
    return sampleEvents.filter(event => {
      const eventDate = new Date(event.date);
      return isSameDay(eventDate, date);
    });
  };
  
  // Navigate to previous month
  const prevMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
    
    // Regenerate calendar days
    const today = new Date();
    const firstDay = new Date(newMonth);
    firstDay.setDate(1);
    firstDay.setDate(1 - firstDay.getDay()); // First day of the week
    
    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(firstDay);
      date.setDate(firstDay.getDate() + i);
      days.push(date);
    }
    
    setCalendarDays(days);
  };
  
  // Navigate to next month
  const nextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
    
    // Regenerate calendar days
    const today = new Date();
    const firstDay = new Date(newMonth);
    firstDay.setDate(1);
    firstDay.setDate(1 - firstDay.getDay()); // First day of the week
    
    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(firstDay);
      date.setDate(firstDay.getDate() + i);
      days.push(date);
    }
    
    setCalendarDays(days);
  };
  
  // Navigate to today
  const goToToday = () => {
    setCurrentMonth(new Date());
    setCalendarDays(generateCalendarDays());
    setSelectedDate(new Date());
  };
  
  // Format time to 12-hour format
  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };
  
  // Get event type color
  const getEventTypeColor = (type) => {
    const colors = {
      school: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      academic: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      sports: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      arts: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      meeting: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };
  
  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Events</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View and manage school events and activities
          </p>
        </div>
        <Link
          to="/admin/events/create"
          className="mt-4 md:mt-0 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors flex items-center"
        >
          <FiPlus className="mr-2 h-4 w-4" /> Create Event
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Section */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Calendar Header */}
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-gray-50 dark:bg-gray-700/50">
              <button 
                onClick={prevMonth}
                className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {format(currentMonth, 'MMMM yyyy')}
              </h2>
              <button 
                onClick={nextMonth}
                className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Calendar Grid */}
            <div className="p-2">
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                  <div key={day} className="py-2">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  const dayEvents = getEventsForDate(day);
                  const isSelected = isSameDay(day, selectedDate);
                  const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
                  
                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(day)}
                      className={`relative p-2 h-12 text-xs rounded-md transition-colors ${
                        isSelected 
                          ? 'bg-blue-100 text-blue-900 font-semibold dark:bg-blue-900 dark:text-blue-100' 
                          : isToday(day) 
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' 
                            : isCurrentMonth 
                              ? 'text-gray-900 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700' 
                              : 'text-gray-400 hover:bg-gray-50 dark:text-gray-500 dark:hover:bg-gray-700/50'
                      }`}
                      disabled={!isCurrentMonth}
                    >
                      {format(day, 'd')}
                      {dayEvents.length > 0 && (
                        <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500"></span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* Today Button */}
            <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex justify-center">
              <button 
                onClick={goToToday}
                className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Today
              </button>
            </div>
            
            {/* Selected Date Events */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-4">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                {isToday(selectedDate) 
                  ? "Today's Events" 
                  : isTomorrow(selectedDate) 
                    ? "Tomorrow's Events" 
                    : `Events on ${format(selectedDate, 'MMMM d, yyyy')}`}
              </h3>
              
              <div className="space-y-3">
                {getEventsForDate(selectedDate).length > 0 ? (
                  getEventsForDate(selectedDate).map((event) => (
                    <div 
                      key={event.id}
                      className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start">
                        <div className={`flex-shrink-0 ${getEventTypeColor(event.type).split(' ')[0]} p-2 rounded-md`}>
                          <FiCalendar className="h-4 w-4" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">{event.title}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center">
                            <FiClock className="mr-1 h-3 w-3" />
                            {formatTime(event.startTime)} - {formatTime(event.endTime)}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center">
                            <FiMapPin className="mr-1 h-3 w-3" />
                            {event.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-2">
                    No events scheduled
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Events List Section */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('upcoming')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'upcoming'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  Upcoming Events
                </button>
                <button
                  onClick={() => setActiveTab('past')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'past'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  Past Events
                </button>
              </nav>
            </div>

            {/* Events List */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredEvents.length > 0 ? (
                filteredEvents.map((event) => {
                  const eventDate = new Date(event.date);
                  const isPast = eventDate < new Date();
                  
                  return (
                    <div 
                      key={event.id}
                      className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className={`flex flex-col items-center justify-center w-16 h-16 rounded-lg ${getEventTypeColor(event.type)}`}>
                            <div className="text-xl font-bold">{format(eventDate, 'd')}</div>
                            <div className="text-xs uppercase">{format(eventDate, 'MMM')}</div>
                          </div>
                        </div>
                        <div className="ml-4 flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white truncate">
                              {event.title}
                            </h3>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              isPast 
                                ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            }`}>
                              {isPast ? 'Completed' : 'Upcoming'}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                            {event.description}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center text-xs text-gray-500 dark:text-gray-400 space-x-4">
                            <span className="flex items-center">
                              <FiClock className="mr-1 h-3.5 w-3.5" />
                              {formatTime(event.startTime)} - {formatTime(event.endTime)}
                            </span>
                            <span className="flex items-center">
                              <FiMapPin className="mr-1 h-3.5 w-3.5" />
                              {event.location}
                            </span>
                            <span className="flex items-center">
                              <FiUsers className="mr-1 h-3.5 w-3.5" />
                              {event.attendees}{event.maxAttendees ? `/${event.maxAttendees}` : ''} attending
                            </span>
                          </div>
                        </div>
                        <div className="ml-4 flex-shrink-0">
                          <FiChevronRight className="h-5 w-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 dark:bg-gray-700">
                    <FiCalendar className="h-6 w-6 text-gray-400" />
                  </div>
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No {activeTab === 'upcoming' ? 'upcoming' : 'past'} events</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {activeTab === 'upcoming' 
                      ? 'No upcoming events are scheduled.' 
                      : 'No past events found.'}
                  </p>
                  {activeTab === 'upcoming' && (
                    <div className="mt-6">
                      <Link
                        to="/admin/events/create"
                        className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <FiPlus className="-ml-1 mr-2 h-5 w-5" />
                        New Event
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
