import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { FiHome, FiUsers, FiBookOpen, FiAward, FiMessageSquare, FiUser, FiSettings } from 'react-icons/fi';

const TeacherDashboard = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: <FiHome />, name: 'Dashboard', path: '' },
    { icon: <FiUsers />, name: 'Students', path: 'students' },
    { icon: <FiBookOpen />, name: 'Assignments', path: 'assignments' },
    { icon: <FiAward />, name: 'Grades', path: 'grades' },
    { icon: <FiMessageSquare />, name: 'Messages', path: 'messages' },
  ];

  const bottomMenuItems = [
    { icon: <FiUser />, name: 'Profile', path: 'profile' },
    { icon: <FiSettings />, name: 'Settings', path: 'settings' },
  ];

  const isActive = (path) => {
    if (path === '') {
      return location.pathname === '/teacher-dashboard' || 
             location.pathname === '/teacher-dashboard/' ||
             location.pathname === '/teacher-dashboard/overview';
    }
    return location.pathname === `/teacher-dashboard/${path}` || 
           location.pathname.startsWith(`/teacher-dashboard/${path}/`);
  };

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 shadow-lg flex flex-col border-r border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-white">SchoolLife</h1>
          <p className="text-sm text-gray-400">Teacher Portal</p>
        </div>
        
        {/* Main Menu */}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={`/teacher-dashboard${item.path === '' ? '' : `/${item.path}`}`}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
        
        {/* Bottom Menu */}
        <div className="p-2 border-t border-gray-700">
          {bottomMenuItems.map((item, index) => (
            <Link
              key={`bottom-${index}`}
              to={`/teacher-dashboard/${item.path}`}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-900">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
