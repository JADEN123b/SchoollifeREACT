import React from 'react';
import { 
  FaUserPlus, 
  FaBook, 
  FaCalendarAlt, 
  FaFileUpload, 
  FaBullhorn, 
  FaCog,
  FaGraduationCap,
  FaChalkboardTeacher
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../assets/Styles/QuickActions.css';

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: 'Add Student',
      icon: <FaGraduationCap className="action-icon" />,
      path: '/students/add',
      color: 'bg-blue-600 hover:bg-blue-700',
      iconColor: 'text-blue-200'
    },
    {
      id: 2,
      title: 'Add Teacher',
      icon: <FaChalkboardTeacher className="action-icon" />,
      path: '/teachers/add',
      color: 'bg-green-600 hover:bg-green-700',
      iconColor: 'text-green-200'
    },
    {
      id: 3,
      title: 'Create Course',
      icon: <FaBook className="action-icon" />,
      path: '/courses/create',
      color: 'bg-purple-600 hover:bg-purple-700',
      iconColor: 'text-purple-200'
    },
    {
      id: 4,
      title: 'Schedule Event',
      icon: <FaCalendarAlt className="action-icon" />,
      path: '/calendar/new',
      color: 'bg-yellow-600 hover:bg-yellow-700',
      iconColor: 'text-yellow-200'
    },
    {
      id: 5,
      title: 'Upload Files',
      icon: <FaFileUpload className="action-icon" />,
      path: '/resources/upload',
      color: 'bg-pink-600 hover:bg-pink-700',
      iconColor: 'text-pink-200'
    },
    {
      id: 6,
      title: 'Announcement',
      icon: <FaBullhorn className="action-icon" />,
      path: '/announcements/new',
      color: 'bg-indigo-600 hover:bg-indigo-700',
      iconColor: 'text-indigo-200'
    },
    {
      id: 7,
      title: 'Settings',
      icon: <FaCog className="action-icon" />,
      path: '/settings',
      color: 'bg-gray-600 hover:bg-gray-700',
      iconColor: 'text-gray-200'
    }
  ];

  return (
    <div className="quick-actions-container">
      <div className="quick-actions-header">
        <h2 className="text-xl font-semibold text-gray-100">Quick Actions</h2>
        <p className="text-sm text-gray-400">Quickly access frequently used features</p>
      </div>
      
      <div className="quick-actions-grid">
        {actions.map((action) => (
          <Link 
            to={action.path} 
            key={action.id}
            className={`quick-action-card ${action.color} transition-all duration-200 transform hover:scale-105`}
          >
            <div className={`action-icon-container ${action.iconColor}`}>
              {action.icon}
            </div>
            <span className="action-title">{action.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;