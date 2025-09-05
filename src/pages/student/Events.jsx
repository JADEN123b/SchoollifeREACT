import React, { useState } from 'react';
import { FiCalendar, FiClock, FiMapPin, FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { format, isToday, parseISO, addDays, subDays, isSameDay, isSameMonth } from 'date-fns';

const Events = () => {
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Sample events data
  const events = [
    // Academic Events
    {
      id: 1,
      title: 'Math Olympiad',
      date: '2025-09-15T09:00:00',
      endTime: '2025-09-15T12:00:00',
      location: 'Main Auditorium',
      description: 'Annual inter-school math competition for grades 9-12. Test your problem-solving skills and compete with the best math minds in the region.',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Academic',
      status: 'Upcoming',
      organizer: 'Math Department',
      capacity: 100,
      registered: 78
    },
    {
      id: 2,
      title: 'Science Fair',
      date: '2025-09-18T10:00:00',
      endTime: '2025-09-18T15:00:00',
      location: 'Science Building',
      description: 'Showcase of innovative student science projects and experiments. Open to all grades with categories in Physics, Chemistry, Biology, and Environmental Science.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Academic',
      status: 'Upcoming',
      organizer: 'Science Club',
      capacity: 200,
      registered: 145
    },
    {
      id: 5,
      title: 'Debate Championship',
      date: '2025-09-22T13:00:00',
      endTime: '2025-09-22T17:00:00',
      location: 'Debate Hall',
      description: 'Inter-school debate competition on current affairs. Topics will be announced one week prior. Teams of 3 required.',
      image: 'https://images.unsplash.com/photo-1505373876331-ff89baa7d4b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Academic',
      status: 'Upcoming',
      organizer: 'Debate Society',
      capacity: 80,
      registered: 65
    },
    
    // Sports Events
    {
      id: 3,
      title: 'Basketball Tournament',
      date: '2025-09-20T14:00:00',
      endTime: '2025-09-20T18:00:00',
      location: 'School Gym',
      description: 'Annual inter-class basketball championship finals. Come support your class team in this exciting tournament!',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Sports',
      status: 'Upcoming',
      organizer: 'Sports Department',
      capacity: 300,
      registered: 0,
      isSpectator: true
    },
    {
      id: 6,
      title: 'Annual Sports Day',
      date: '2025-09-28T08:00:00',
      endTime: '2025-09-28T16:00:00',
      location: 'School Field',
      description: 'A day filled with various sports activities and competitions. Events include 100m dash, relay races, long jump, and more!',
      image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Sports',
      status: 'Upcoming',
      organizer: 'PE Department',
      capacity: 500,
      registered: 0
    },
    
    // Arts & Culture Events
    {
      id: 4,
      title: 'Music Concert',
      date: '2025-09-25T17:00:00',
      endTime: '2025-09-25T20:00:00',
      location: 'School Auditorium',
      description: 'Annual music concert featuring school bands, orchestra, and choirs. Special performances by the Jazz Ensemble and String Quartet.',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Arts',
      status: 'Upcoming',
      organizer: 'Music Department',
      capacity: 400,
      registered: 0,
      ticketPrice: '$5'
    },
    {
      id: 7,
      title: 'Art Exhibition',
      date: '2025-09-30T10:00:00',
      endTime: '2025-10-02T16:00:00',
      location: 'Art Gallery',
      description: 'Exhibition of student artwork from all grades. Featuring paintings, sculptures, digital art, and photography.',
      image: 'https://images.unsplash.com/photo-1531913764164-f85c52d6e654?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Arts',
      status: 'Upcoming',
      organizer: 'Art Department',
      capacity: 100,
      registered: 0
    },
    
    // Workshops & Seminars
    {
      id: 8,
      title: 'Coding Workshop',
      date: '2025-10-05T15:00:00',
      endTime: '2025-10-05T17:30:00',
      location: 'Computer Lab 3',
      description: 'Learn the basics of Python programming. No prior experience required. Bring your laptop if possible.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Academic',
      status: 'Upcoming',
      organizer: 'Coding Club',
      capacity: 30,
      registered: 22
    },
    
    // Community Service
    {
      id: 9,
      title: 'Beach Cleanup',
      date: '2025-10-12T08:00:00',
      endTime: '2025-10-12T12:00:00',
      location: 'Sunset Beach',
      description: 'Join us for a community service event to clean up our local beach. Gloves and trash bags will be provided.',
      image: 'https://images.unsplash.com/photo-1587370560945-5a2b9b4a9a9b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Community',
      status: 'Upcoming',
      organizer: 'Eco Club',
      capacity: 50,
      registered: 32
    },
    
    // Career & College
    {
      id: 10,
      title: 'College Fair',
      date: '2025-10-18T09:00:00',
      endTime: '2025-10-18T14:00:00',
      location: 'Gymnasium',
      description: 'Meet with representatives from top universities and colleges. Bring your questions and transcripts.',
      image: 'https://images.unsplash.com/photo-1523050853548-5d2432f4a481?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'Academic',
      status: 'Upcoming',
      organizer: 'Guidance Office',
      capacity: 200,
      registered: 0
    }
  ];
  
  // Constants
  const categories = ['All', 'Academic', 'Sports', 'Arts', 'Community'];
  
  // Calendar functions
  const generateCalendarDays = () => {
    const today = new Date();
    const days = [];
    for (let i = -7; i < 14; i++) {
      const date = addDays(today, i);
      days.push(date);
    }
    return days;
  };

  const [calendarDays, setCalendarDays] = useState(generateCalendarDays());
  
  // Event processing
  const upcomingEvents = [...events]
    .filter(event => new Date(event.date) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));
    
  const selectedDateEvents = events.filter(event => 
    isSameDay(parseISO(event.date), selectedDate)
  );
  
  // Navigation handlers
  const nextWeek = () => {
    setCalendarDays(prevDays => prevDays.map(day => addDays(day, 7)));
  };
  
  const previousWeek = () => {
    setCalendarDays(prevDays => prevDays.map(day => subDays(day, 7)));
  };

  // Filter events by search and category
  const filteredUpcomingEvents = upcomingEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans overflow-x-hidden">
      <div className="max-w-9xl mx-auto w-full">
        {/* Header with search and filter */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">School Events</h1>
          <p className="text-gray-600 text-sm md:text-base mb-4">Find and register for upcoming school events</p>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                className="w-full pl-10 pr-4 py-2 text-sm md:text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm'
                  } rounded-xl`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Events List */}
            <div className="space-y-4">
              {filteredUpcomingEvents.map((event) => (
                <div 
                  key={event.id} 
                  className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-48 md:w-56 lg:w-64 h-48 flex-shrink-0 relative overflow-hidden">
                      <img 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                        src={event.image} 
                        alt={event.title} 
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs font-semibold text-gray-800 shadow-sm">
                        {event.category}
                      </div>
                    </div>
                    <div className="p-6 flex-1">
                      <div className="flex items-center text-sm text-blue-600 font-medium mb-2">
                        <span className="inline-flex items-center">
                          <FiCalendar className="mr-1.5" />
                          {format(parseISO(event.date), 'MMMM d, yyyy')}
                        </span>
                        <span className="mx-2 text-gray-300">•</span>
                        <span className="text-gray-500">
                          {format(parseISO(event.date), 'h:mm a')} - {format(parseISO(event.endTime), 'h:mm a')}
                        </span>
                      </div>
                      
                      <h2 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h2>
                      <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>
                      
                      <div className="flex items-center text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-2.5 inline-flex">
                        <FiMapPin className="mr-2 text-blue-500" />
                        {event.location}
                      </div>
                      
                      <div className="mt-6 flex items-center gap-4">
                        <button className="px-5 py-2.5 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors duration-200">
                          Learn More
                        </button>
                        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 shadow-md">
                          Register Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Calendar Sidebar */}
          <div className="w-full lg:w-72 xl:w-80 2xl:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-4 lg:top-8">
              <div className="p-6 bg-blue-600 text-white">
                <h2 className="text-xl font-bold">Calendar</h2>
                <p className="text-blue-100 text-sm mt-1">
                  {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                </p>
              </div>
              
              <div className="p-5">
                <div className="flex items-center justify-between mb-5">
                  <button 
                    onClick={previousWeek}
                    className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <FiChevronLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <span className="font-semibold text-gray-800">
                    {format(calendarDays[7], 'MMMM yyyy')}
                  </span>
                  <button 
                    onClick={nextWeek}
                    className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <FiChevronRight className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                
                <div className="grid grid-cols-7 gap-1 mb-3">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                    <div key={day} className="text-center text-xs font-semibold text-gray-500 py-1">
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, i) => {
                    const dayEvents = upcomingEvents.filter(
                      (event) => isSameDay(parseISO(event.date), day)
                    );
                    const isSelected = isSameDay(day, selectedDate);
                    const isTodayFlag = isToday(day);
                    const isCurrentMonth = isSameMonth(day, calendarDays[7]);
                    
                    return (
                      <div key={i} className="flex justify-center p-1">
                        <button
                          onClick={() => setSelectedDate(day)}
                          className={`relative w-10 h-10 rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 ${
                            isSelected
                              ? 'bg-blue-600 text-white shadow-lg'
                              : isTodayFlag
                              ? 'bg-blue-50 text-blue-600 font-semibold'
                              : !isCurrentMonth
                              ? 'text-gray-300'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {format(day, 'd')}
                          {dayEvents.length > 0 && !isSelected && (
                            <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Events for selected date */}
              <div className="border-t border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">
                    {isToday(selectedDate) ? "Today's Events" : `Events on ${format(selectedDate, 'MMM d')}`}
                  </h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {selectedDateEvents.length} {selectedDateEvents.length === 1 ? 'event' : 'events'}
                  </span>
                </div>
                
                {selectedDateEvents.length > 0 ? (
                  <div className="space-y-3">
                    {selectedDateEvents.map((event) => (
                      <div 
                        key={event.id} 
                        className="group p-3 -mx-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                      >
                        <div className="flex items-start">
                          <div className="flex-shrink-0 mt-0.5">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                              <FiCalendar className="w-4 h-4" />
                            </div>
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                              {event.title}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5 flex items-center">
                              <FiClock className="mr-1.5" />
                              {format(parseISO(event.date), 'h:mm a')} • {event.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                      <FiCalendar className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-gray-500">No events scheduled</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;