import React from 'react';
import { FiUser, FiDollarSign, FiCheckCircle, FiBookOpen, FiMessageSquare } from 'react-icons/fi';

const getActivityIcon = (type) => {
  switch (type) {
    case 'enrollment':
      return <FiUser className="h-4 w-4 text-indigo-500" />;
    case 'payment':
      return <FiDollarSign className="h-4 w-4 text-green-500" />;
    case 'attendance':
      return <FiCheckCircle className="h-4 w-4 text-blue-500" />;
    case 'assignment':
      return <FiBookOpen className="h-4 w-4 text-yellow-500" />;
    default:
      return <FiMessageSquare className="h-4 w-4 text-gray-400" />;
  }
};

const RecentActivity = ({ activities = [] }) => {
  if (activities.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500">
        No recent activities to display.
      </div>
    );
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {activities.map((activity, activityIdx) => (
          <li key={activity.id}>
            <div className="relative pb-8">
              {activityIdx !== activities.length - 1 ? (
                <span 
                  className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" 
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex space-x-3">
                <div>
                  <span
                    className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                      activity.type === 'enrollment' ? 'bg-indigo-100' :
                      activity.type === 'payment' ? 'bg-green-100' :
                      activity.type === 'attendance' ? 'bg-blue-100' :
                      activity.type === 'assignment' ? 'bg-yellow-100' : 'bg-gray-100'
                    }`}
                  >
                    {getActivityIcon(activity.type)}
                  </span>
                </div>
                <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                  <div>
                    <p className="text-sm text-gray-800">
                      {activity.message}
                    </p>
                  </div>
                  <div className="text-right text-sm whitespace-nowrap text-gray-500">
                    <time dateTime={activity.time}>
                      {activity.time}
                    </time>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
