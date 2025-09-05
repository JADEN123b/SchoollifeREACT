import React from 'react';
import { FiCalendar, FiClock, FiMapPin } from 'react-icons/fi';

const Schedule = () => {
  // Sample schedule data - replace with actual data from your backend
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = [
    { id: 1, time: '8:00 AM - 9:30 AM' },
    { id: 2, time: '9:45 AM - 11:15 AM' },
    { id: 3, time: '11:30 AM - 1:00 PM' },
    { id: 4, time: '1:45 PM - 3:15 PM' },
    { id: 5, time: '3:30 PM - 5:00 PM' },
  ];

  const schedule = {
    'Monday': [
      { id: 1, subject: 'Mathematics', teacher: 'Mr. Smith', room: '204' },
      { id: 2, subject: 'Physics', teacher: 'Dr. Johnson', room: '105' },
      { id: 3, subject: 'Break', teacher: '', room: '' },
      { id: 4, subject: 'Chemistry', teacher: 'Ms. Williams', room: '208' },
      { id: 5, subject: 'English', teacher: 'Mrs. Brown', room: '312' },
    ],
    // Add other days with similar structure
  };

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">My Weekly Schedule</h3>
        <p className="mt-1 text-sm text-gray-500">View your class schedule for the week</p>
      </div>
      
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full align-middle">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
                {days.map((day) => (
                  <th key={day} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {timeSlots.map((timeSlot) => (
                <tr key={timeSlot.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {timeSlot.time}
                  </td>
                  {days.map((day) => {
                    const classInfo = schedule[day]?.[timeSlot.id - 1];
                    return (
                      <td key={`${day}-${timeSlot.id}`} className="px-6 py-4 whitespace-nowrap">
                        {classInfo?.subject ? (
                          <div className="bg-indigo-50 p-3 rounded-lg">
                            <h4 className="text-sm font-medium text-indigo-800">{classInfo.subject}</h4>
                            <div className="mt-1 flex items-center text-xs text-gray-500">
                              <FiMapPin className="mr-1" />
                              <span>Room {classInfo.room}</span>
                            </div>
                            <div className="mt-1 text-xs text-gray-500">{classInfo.teacher}</div>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-500">
                            {classInfo?.subject === 'Break' ? 'Break' : 'No Class'}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="bg-gray-50 px-4 py-4 sm:px-6">
        <div className="text-sm text-gray-500">
          <p>Note: Schedule is subject to change. Please check regularly for updates.</p>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
