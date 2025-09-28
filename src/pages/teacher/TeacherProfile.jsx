import React from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaChalkboardTeacher, FaGraduationCap, FaCalendarAlt, FaEdit } from 'react-icons/fa';

const TeacherProfile = () => {
  // Sample data - in a real app, this would come from an API or context
  const teacherData = {
    name: 'Alex Johnson',
    email: 'alex.johnson@schoolife.com',
    phone: '+1 (555) 123-4567',
    address: '123 Education St, Learning City, 10101',
    subjects: ['Mathematics', 'Physics'],
    gradeLevels: ['9th', '10th', '11th'],
    joinDate: 'January 15, 2020',
    bio: 'Dedicated educator with a passion for making complex concepts simple and engaging for all students.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  };

  return (
    <div className="p-4 md:p-6 text-gray-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl md:text-2xl font-bold">My Profile</h1>
        <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs md:text-sm">
          <FaEdit className="text-xs" /> <span className="hidden sm:inline">Edit Profile</span>
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-4 md:p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Avatar Section */}
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-blue-500 mb-3">
              <img 
                src={teacherData.avatar} 
                alt={teacherData.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-lg md:text-xl font-semibold text-center">{teacherData.name}</h2>
            <p className="text-gray-400 text-xs md:text-sm">Mathematics & Physics Teacher</p>
          </div>

          {/* Details Section */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 md:mt-1 text-blue-400">
                  <FaEnvelope className="text-sm md:text-base" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-400">Email</p>
                  <p className="text-white text-sm md:text-base">{teacherData.email}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-0.5 md:mt-1 text-blue-400">
                  <FaPhone className="text-sm md:text-base" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-400">Phone</p>
                  <p className="text-white text-sm md:text-base">{teacherData.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-0.5 md:mt-1 text-blue-400">
                  <FaMapMarkerAlt className="text-sm md:text-base" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-400">Address</p>
                  <p className="text-white text-sm md:text-base">{teacherData.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-0.5 md:mt-1 text-blue-400">
                  <FaChalkboardTeacher className="text-sm md:text-base" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-400">Subjects</p>
                  <p className="text-white text-sm md:text-base">{teacherData.subjects.join(', ')}</p>
                </div>
              </div>
            </div>
            
            {/* Bio Section */}
            <div className="mt-6 pt-4 border-t border-gray-700">
              <h3 className="text-sm md:text-base font-semibold text-gray-300 mb-2">About Me</h3>
              <p className="text-gray-300 text-sm md:text-base">{teacherData.bio}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Additional Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Schedule Summary */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-200">Weekly Schedule</h3>
          <div className="space-y-3">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
              <div key={day} className="flex justify-between items-center p-2 hover:bg-gray-700 rounded-lg">
                <span className="text-sm md:text-base font-medium">{day}</span>
                <span className="text-xs md:text-sm bg-blue-600 px-2 py-1 rounded-full">8:00 AM - 3:00 PM</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-200">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-700 p-3 md:p-4 rounded-lg text-center">
              <p className="text-xl md:text-2xl font-bold text-blue-400">5</p>
              <p className="text-xs md:text-sm text-gray-400 mt-1">Classes</p>
            </div>
            <div className="bg-gray-700 p-3 md:p-4 rounded-lg text-center">
              <p className="text-xl md:text-2xl font-bold text-green-400">142</p>
              <p className="text-xs md:text-sm text-gray-400 mt-1">Students</p>
            </div>
            <div className="bg-gray-700 p-3 md:p-4 rounded-lg text-center">
              <p className="text-xl md:text-2xl font-bold text-yellow-400">24</p>
              <p className="text-xs md:text-sm text-gray-400 mt-1">Pending Tasks</p>
            </div>
            <div className="bg-gray-700 p-3 md:p-4 rounded-lg text-center">
              <p className="text-xl md:text-2xl font-bold text-purple-400">98%</p>
              <p className="text-xs md:text-sm text-gray-400 mt-1">Attendance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
