import React from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiUsers, FiCalendar, FiDollarSign, FiPlus, FiArrowUpRight } from 'react-icons/fi';

const StatCard = ({ icon, title, value, change, to }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center justify-between">
      <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
        {icon}
      </div>
      <Link to={to} className="text-gray-400 hover:text-gray-600">
        <FiArrowUpRight />
      </Link>
    </div>
    <div className="mt-4">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <div className="flex items-end justify-between mt-1">
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
        {change && (
          <span className={`text-sm font-medium ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
      </div>
    </div>
  </div>
);

const QuickAction = ({ icon, title, description, to }) => (
  <Link
    to={to}
    className="flex items-start p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
  >
    <div className="p-2 rounded-md bg-blue-50 text-blue-600 mr-4">
      {icon}
    </div>
    <div>
      <h3 className="font-medium text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  </Link>
);

const RecentActivityItem = ({ title, description, time, icon }) => (
  <div className="flex items-start pb-4 last:pb-0">
    <div className="p-2 rounded-full bg-blue-50 text-blue-600 mr-3">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
    <div className="ml-4 text-xs text-gray-400 whitespace-nowrap">{time}</div>
  </div>
);

const UniversityDashboard = () => {
  const stats = [
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: 'Total Students',
      value: '2,845',
      change: 12,
      to: '/university/students'
    },
    {
      icon: <FiBookOpen className="w-6 h-6" />,
      title: 'Active Courses',
      value: '156',
      change: 5,
      to: '/university/courses'
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: 'Faculty Members',
      value: '184',
      change: 3,
      to: '/university/faculty'
    },
    {
      icon: <FiDollarSign className="w-6 h-6" />,
      title: 'Revenue',
      value: '$245,231',
      change: -2,
      to: '/university/finance'
    },
  ];

  const quickActions = [
    {
      icon: <FiPlus className="w-5 h-5" />,
      title: 'Add New Course',
      description: 'Create a new academic course',
      to: '/university/courses/new'
    },
    {
      icon: <FiUsers className="w-5 h-5" />,
      title: 'Enroll Students',
      description: 'Add new students to the system',
      to: '/university/students/enroll'
    },
    {
      icon: <FiCalendar className="w-5 h-5" />,
      title: 'Schedule Event',
      description: 'Create a new academic event',
      to: '/university/calendar/new'
    },
  ];

  const recentActivities = [
    {
      icon: <FiBookOpen className="w-4 h-4" />,
      title: 'New Course Added',
      description: 'Introduction to Artificial Intelligence',
      time: '2h ago'
    },
    {
      icon: <FiUsers className="w-4 h-4" />,
      title: 'New Student Registration',
      description: 'John Doe enrolled in Computer Science',
      time: '5h ago'
    },
    {
      icon: <FiCalendar className="w-4 h-4" />,
      title: 'Upcoming Event',
      description: 'Faculty Meeting - Tomorrow at 10:00 AM',
      time: '1d ago'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, Admin</h1>
        <p className="mt-1 text-gray-500">Here's what's happening with your university today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
            <Link to="/university/actions" className="text-sm font-medium text-blue-600 hover:text-blue-500">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {quickActions.map((action, index) => (
              <QuickAction key={index} {...action} />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
            <Link to="/university/activity" className="text-sm font-medium text-blue-600 hover:text-blue-500">
              View all
            </Link>
          </div>
          <div className="mt-4 bg-white rounded-lg shadow divide-y divide-gray-200 p-4">
            {recentActivities.map((activity, index) => (
              <RecentActivityItem key={index} {...activity} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityDashboard;
