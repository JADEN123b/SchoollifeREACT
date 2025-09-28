import React, { useState } from 'react';
import { FiBell, FiCheck, FiX, FiAlertCircle, FiInfo, FiCheckCircle } from 'react-icons/fi';
import '../assets/Styles/NotificationCenter.css';

const NotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Assignment',
      message: 'Math homework has been assigned',
      time: '10 min ago',
      read: false,
      type: 'assignment'
    },
    {
      id: 2,
      title: 'System Update',
      message: 'New features available in the dashboard',
      time: '1 hour ago',
      read: false,
      type: 'system'
    },
    {
      id: 3,
      title: 'Grade Posted',
      message: 'Your Science test grade is available',
      time: '3 hours ago',
      read: true,
      type: 'grade'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({
      ...notification,
      read: true
    })));
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'assignment':
        return <FiBook className="text-blue-500" />;
      case 'system':
        return <FiInfo className="text-yellow-500" />;
      case 'grade':
        return <FiCheckCircle className="text-green-500" />;
      default:
        return <FiAlertCircle className="text-gray-500" />;
    }
  };

  return (
    <div className="notification-center">
      <button 
        className="notification-bell relative p-2 rounded-full hover:bg-gray-700 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FiBell className="text-xl text-gray-300" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            <div className="flex items-center space-x-2">
              <button 
                onClick={markAllAsRead}
                className="text-xs text-blue-400 hover:text-blue-300"
              >
                Mark all as read
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <FiX />
              </button>
            </div>
          </div>
          
          <div className="notification-list">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div 
                  key={notification.id}
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                >
                  <div className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <h4 className="notification-title">{notification.title}</h4>
                    <p className="notification-message">{notification.message}</p>
                    <div className="notification-footer">
                      <span className="notification-time">{notification.time}</span>
                      {!notification.read && (
                        <button 
                          onClick={() => markAsRead(notification.id)}
                          className="mark-read-btn"
                          title="Mark as read"
                        >
                          <FiCheck size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-notifications">
                <p>No new notifications</p>
              </div>
            )}
          </div>
          
          <div className="notification-footer">
            <button className="view-all-btn">
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;