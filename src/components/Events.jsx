import React, { useState } from 'react';
import { FiPlus, FiSearch, FiChevronDown } from 'react-icons/fi';
import Modal from './Modal';
import EventForm from './EventForm';
import EventCard from './EventCard';

const EventsDashboard = () => {
  // Sample events data - replace with API calls in a real application
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Parent-Teacher Meeting',
      description: 'Quarterly parent-teacher conference',
      date: '2023-10-15',
      time: '14:00',
      location: 'School Auditorium',
      category: 'Academic',
      attendees: 45,
    },
    {
      id: 2,
      title: 'Sports Day',
      description: 'Annual sports competition',
      date: '2023-10-22',
      time: '09:00',
      location: 'School Ground',
      category: 'Sports',
      attendees: 120,
    },
    {
      id: 3,
      title: 'Science Fair',
      description: 'Student science projects exhibition',
      date: '2023-11-05',
      time: '10:00',
      location: 'Science Block',
      category: 'Academic',
      attendees: 85,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Academic', 'Sports', 'Cultural', 'Holiday', 'Meeting', 'Other'];

  const handleAddOrUpdate = (eventData) => {
    if (editingEvent) {
      setEvents(events.map((event) =>
        event.id === editingEvent.id ? { ...eventData, id: editingEvent.id } : event
      ));
    } else {
      const newEvent = {
        ...eventData,
        id: Math.max(0, ...events.map((e) => e.id)) + 1,
        attendees: parseInt(eventData.attendees) || 0,
      };
      setEvents([...events, newEvent]);
    }
    setShowModal(false);
    setEditingEvent(null);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 p-6">
      <div className="container mx-auto">
        {/* Header and Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Events Calendar</h1>
            <p className="text-gray-400 mt-1">Manage all school events and activities</p>
          </div>
          <button
            onClick={() => {
              setEditingEvent(null);
              setShowModal(true);
            }}
            className="mt-4 md:mt-0 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-colors flex items-center"
          >
            <FiPlus className="mr-2" />
            Add New Event
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-gray-800 rounded-xl p-4 mb-8 border border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="relative flex-1 max-w-lg">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search events by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative">
              <select
                className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2.5 pr-8 appearance-none"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <FiChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 text-gray-500">
                <FiCalendar className="w-full h-full" />
              </div>
              <p className="text-gray-400 text-lg font-medium">No events found.</p>
              <p className="text-gray-500 mt-1">Try a different search or add a new event to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Event Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingEvent(null);
        }}
        title={editingEvent ? 'Edit Event' : 'Add New Event'}
      >
        <EventForm
          event={editingEvent}
          onSubmit={handleAddOrUpdate}
          onCancel={() => {
            setShowModal(false);
            setEditingEvent(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default EventsDashboard;