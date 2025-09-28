import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiBookOpen,
  FiUsers,
  FiCalendar,
  FiFileText,
  FiSettings,
  FiLogOut,
  FiChevronRight
} from 'react-icons/fi';

const UniversitySidebar = ({ isOpen, onClose }) => {
  const navItems = [
    { to: '/university', icon: <FiHome className="w-5 h-5" />, text: 'Dashboard' },
    { to: '/university/courses', icon: <FiBookOpen className="w-5 h-5" />, text: 'Courses' },
    { to: '/university/students', icon: <FiUsers className="w-5 h-5" />, text: 'Students' },
    { to: '/university/faculty', icon: <FiUsers className="w-5 h-5" />, text: 'Faculty' },
    { to: '/university/departments', icon: <FiFileText className="w-5 h-5" />, text: 'Departments' },
    { to: '/university/programs', icon: <FiFileText className="w-5 h-5" />, text: 'Programs' },
    { to: '/university/calendar', icon: <FiCalendar className="w-5 h-5" />, text: 'Academic Calendar' },
    { to: '/university/settings', icon: <FiSettings className="w-5 h-5" />, text: 'Settings' },
  ];

  return (
    <>
      {/* Mobile sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0 z-40 w-64 bg-white shadow-lg transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-blue-600">Schoolife University</h2>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
                onClick={onClose}
              >
                <span className="flex items-center justify-center w-6 h-6 mr-3">
                  {item.icon}
                </span>
                {item.text}
                <FiChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </NavLink>
            ))}
          </nav>

          {/* User profile and logout */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">University Admin</p>
                <p className="text-xs text-gray-500">admin@university.edu</p>
              </div>
            </div>
            <button
              className="mt-4 w-full flex items-center justify-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
              onClick={onClose}
            >
              <FiLogOut className="w-4 h-4 mr-2" />
              Sign out
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UniversitySidebar;
