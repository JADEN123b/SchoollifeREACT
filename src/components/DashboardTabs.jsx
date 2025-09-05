import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const activeTab = tabs.findIndex(tab => location.pathname.startsWith(tab.path));
  const [active, setActive] = useState(activeTab === -1 ? 0 : activeTab);

  const handleTabClick = (idx, path) => {
    setActive(idx);
    navigate(path);
  };

  return (
    <div className="mb-8">
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab, idx) => (
          <Link
            key={tab.label}
            to={tab.path}
            className={`flex items-center px-4 py-2 font-medium transition-colors ${
              active === idx
                ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleTabClick(idx, tab.path);
            }}
          >
            {tab.icon}
            {tab.label}
          </Link>
        ))}
      </div>
      <div className="mt-6">
        {active === 0 && (
          <div className="text-gray-600 dark:text-gray-300">
            {/* Overview content will be shown by default */}
          </div>
        )}
      </div>
    </div>
  );
}