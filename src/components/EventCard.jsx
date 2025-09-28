import React from 'react';
import { FiCalendar, FiClock, FiMapPin, FiUsers, FiEdit2, FiTrash2 } from 'react-icons/fi';

const EventCard = ({ event, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      'Academic': 'bg-blue-900/50 text-blue-300',
      'Sports': 'bg-green-900/50 text-green-300',
      'Cultural': 'bg-purple-900/50 text-purple-300',
      'Holiday': 'bg-yellow-900/50 text-yellow-300',
      'Meeting': 'bg-red-900/50 text-red-300',
      'Other': 'bg-gray-700/50 text-gray-300',
    };
    return colors[category] || 'bg-gray-700/50 text-gray-300';
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">{event.title}</h3>
            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(event.category)} mb-3`}>
              {event.category}
            </span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(event)}
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="Edit Event"
              aria-label="Edit event"
            >
              <FiEdit2 size={18} />
            </button>
            <button
              onClick={() => onDelete(event.id)}
              className="text-gray-400 hover:text-red-400 transition-colors"
              title="Delete Event"
              aria-label="Delete event"
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        </div>
        <p className="text-gray-300 text-sm mb-4">{event.description}</p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-gray-400">
            <FiCalendar className="mr-2" />
            <span className="font-medium">Date:</span>{' '}
            {new Date(event.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
          <div className="flex items-center text-gray-400">
            <FiClock className="mr-2" />
            <span className="font-medium">Time:</span> {event.time}
          </div>
          <div className="flex items-center text-gray-400">
            <FiMapPin className="mr-2" />
            <span className="font-medium">Location:</span> {event.location}
          </div>
          <div className="flex items-center text-gray-400 pt-2 border-t border-gray-700 mt-2">
            <FiUsers className="mr-2" />
            <span className="font-medium">Attendees:</span> {event.attendees}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
