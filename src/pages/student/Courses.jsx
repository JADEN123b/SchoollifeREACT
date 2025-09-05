import React, { useState } from 'react';
import { FiBookOpen, FiClock, FiUsers, FiCalendar, FiSearch, FiMapPin } from 'react-icons/fi';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sample courses data - replace with actual data from your backend
  const courses = [
    {
      id: 1,
      code: 'MATH-201',
      name: 'Advanced Algebra',
      teacher: 'Mr. Smith',
      schedule: 'Mon, Wed, Fri • 10:00 AM - 11:30 AM',
      room: '204',
      credits: 4,
      progress: 75,
      assignmentsDue: 2,
    },
    {
      id: 2,
      code: 'PHYS-101',
      name: 'Physics I',
      teacher: 'Dr. Johnson',
      schedule: 'Tue, Thu • 1:00 PM - 2:30 PM',
      room: '105',
      credits: 4,
      progress: 60,
      assignmentsDue: 1,
    },
    {
      id: 3,
      code: 'CHEM-201',
      name: 'Organic Chemistry',
      teacher: 'Ms. Williams',
      schedule: 'Mon, Wed • 2:00 PM - 3:30 PM',
      room: '208',
      credits: 4,
      progress: 45,
      assignmentsDue: 0,
    },
    {
      id: 4,
      code: 'ENG-101',
      name: 'English Literature',
      teacher: 'Mrs. Brown',
      schedule: 'Tue, Thu • 11:00 AM - 12:30 PM',
      room: '312',
      credits: 3,
      progress: 30,
      assignmentsDue: 1,
    },
  ];

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
          <p className="mt-1 text-sm text-gray-500">View and manage your enrolled courses</p>
        </div>
        <div className="relative w-full sm:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{course.name}</h3>
                  <p className="text-sm font-medium text-indigo-600">{course.code}</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  {course.credits} Credits
                </span>
              </div>
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <FiUsers className="flex-shrink-0 mr-2 h-4 w-4 text-gray-400" />
                  <span>{course.teacher}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FiCalendar className="flex-shrink-0 mr-2 h-4 w-4 text-gray-400" />
                  <span>{course.schedule}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FiMapPin className="flex-shrink-0 mr-2 h-4 w-4 text-gray-400" />
                  <span>Room {course.room}</span>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>Course Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full" 
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
              
              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                  {course.assignmentsDue} {course.assignmentsDue === 1 ? 'assignment' : 'assignments'} due
                </span>
                <button
                  type="button"
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  View Course
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
