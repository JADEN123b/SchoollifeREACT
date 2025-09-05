import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  FiHome, FiCalendar, FiBookOpen, FiAward, 
  FiUsers, FiBell, FiLogOut, FiMenu 
} from 'react-icons/fi';

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    const path = location.pathname.split('/').pop();
    return path === 'student-dashboard' ? 'overview' : path || 'overview';
  };

  const handleLogout = () => {
    // Handle logout logic here
    navigate('/login');
  };

  const menuItems = [
    { icon: <FiHome />, name: 'Overview', path: 'overview' },
    { icon: <FiCalendar />, name: 'Schedule', path: 'schedule' },
    { icon: <FiBookOpen />, name: 'Courses', path: 'courses' },
    { icon: <FiAward />, name: 'Grades', path: 'grades' },
    { icon: <FiCalendar />, name: 'Events', path: 'events' },
    { icon: <FiBookOpen />, name: 'Clubs', path: 'clubs' },
    { icon: <FiUsers />, name: 'Teachers', path: 'teachers' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 shadow-lg flex flex-col transition-all duration-300`}>
        <div className="p-4 border-b border-gray-800">
          <h1 className={`text-xl font-bold text-white ${!sidebarOpen ? 'hidden' : ''}`}>SchoolLife</h1>
        </div>
        <nav className="flex-1 overflow-y-auto">
          <ul className="space-y-2 p-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <button
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    getActiveTab() === item.path ? 'bg-blue-600 text-white' : 'text-gray-200 hover:bg-gray-800'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {sidebarOpen && <span>{item.name}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-gray-800 shadow-sm">
          <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-200 hover:text-white focus:outline-none"
              >
                <FiMenu className="h-6 w-6" />
              </button>
              
              <div className="flex items-center space-x-4">
                <button className="relative p-2 text-gray-200 hover:text-white">
                  <FiBell className="text-xl" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-gray-200 hover:text-white"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
          <div className="max-w-9xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;