import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiCalendar, FiUsers, FiBookOpen } from "react-icons/fi";

const tabs = [
  { 
    label: "Overview",
    path: "/admin/dashboard",
    icon: null
  },
  { 
    label: "Events",
    path: "/admin/events",
    icon: <FiCalendar className="mr-2" />
  },
  { 
    label: "Clubs",
    path: "/admin/clubs",
    icon: <FiUsers className="mr-2" />
  },
  { 
    label: "News",
    path: "/admin/news",
    icon: <FiBookOpen className="mr-2" />
  },
];

export default function DashboardTabs() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(0);

  // Update active tab when location changes
  useEffect(() => {
    const currentTabIndex = tabs.findIndex(tab => 
      location.pathname === tab.path || 
      (location.pathname.startsWith(tab.path) && tab.path !== '/admin/dashboard')
    );
    
    if (currentTabIndex !== -1) {
      setActiveTab(currentTabIndex);
    }
  }, [location.pathname]);

  return (
    <div className="mb-6">
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab, idx) => (
          <NavLink
            key={tab.label}
            to={tab.path}
            className={({ isActive }) => `
              flex items-center px-4 py-2 font-medium transition-colors
              ${isActive 
                ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' 
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }
            `}
          >
            {tab.icon}
            {tab.label}
          </NavLink>
        ))}
      </div>
      <div className="mt-6">
        {activeTab === 0 && (
          <div className="text-gray-600 dark:text-gray-300">
            {/* Overview content will be shown by default */}
          </div>
        )}
      </div>
    </div>
  );
}