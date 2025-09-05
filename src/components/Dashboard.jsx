import React, { useEffect } from "react";
import { useLocation, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon, FiCalendar, FiUsers, FiBookOpen } from 'react-icons/fi';
import AttendanceChart from "./AttendanceChart";
import DashboardTabs from "./DashboardTabs";
import EventCalendar from "./EventCalendar";
import NewsFeed from "./NewsFeed";
import AdminActions from "./AdminActions";
import Clubs from "./Clubs";

// KPI data
const kpis = [
  { label: "Students", value: 1240, delta: "+3.2%" },
  { label: "Teachers", value: 86, delta: "+1.1%" },
  { label: "Classes", value: 54, delta: "0.0%" },
  { label: "Attendance", value: "96.4%", delta: "+0.8%" },
];

// Upcoming exams data
const upcomingExams = [
  { subject: "Mathematics", class: "Form 5", date: "2025-09-02", room: "Hall A" },
  { subject: "English", class: "Form 4", date: "2025-09-04", room: "Hall B" },
  { subject: "Biology", class: "Form 6", date: "2025-09-05", room: "Lab 1" },
  { subject: "History", class: "Form 3", date: "2025-09-06", room: "Hall C" },
];

// KPI Card Component
const KpiCard = ({ label, value, delta }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold mt-1 text-gray-900 dark:text-white">{value}</p>
      </div>
      <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 dark:bg-green-900 dark:bg-opacity-30 text-green-800 dark:text-green-400">
        {delta}
      </span>
    </div>
  </div>
);

// Upcoming Exams Component
const UpcomingExams = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
    <h3 className="font-medium text-gray-900 dark:text-white mb-4">Upcoming Exams</h3>
    <div className="space-y-4">
      {upcomingExams.map((exam, index) => (
        <div key={index} className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{exam.subject}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{exam.class}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-700 dark:text-gray-300">
              {new Date(exam.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">{exam.room}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Recent Enrollments Component
const RecentEnrollments = () => {
  const recentEnrollments = [
    { id: "STU-8421", name: "Awa T.", grade: "Form 3", date: "2025-08-24" },
    { id: "STU-8422", name: "Ben O.", grade: "Form 2", date: "2025-08-23" },
    { id: "STU-8423", name: "Caro N.", grade: "Form 4", date: "2025-08-22" },
    { id: "STU-8424", name: "Daniel M.", grade: "Form 1", date: "2025-08-22" },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Enrollments</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="py-3 px-4 text-left text-gray-500 dark:text-gray-400 font-medium">ID</th>
              <th className="py-3 px-4 text-left text-gray-500 dark:text-gray-400 font-medium">Name</th>
              <th className="py-3 px-4 text-left text-gray-500 dark:text-gray-400 font-medium">Grade</th>
              <th className="py-3 px-4 text-left text-gray-500 dark:text-gray-400 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentEnrollments.map((enrollment) => (
              <tr key={enrollment.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750">
                <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{enrollment.id}</td>
                <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{enrollment.name}</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{enrollment.grade}</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                  {new Date(enrollment.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Main Dashboard Component
const Dashboard = () => {
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useTheme();
  
  // Only render if we're on the dashboard route
  if (!location.pathname.includes('dashboard')) {
    return null;
  }

  return (
    <div className="dark:bg-gray-900 min-h-screen space-y-6 p-6 transition-colors duration-200">
      {/* Theme Toggle */}
      <div className="flex justify-end mb-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>
      </div>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <KpiCard key={index} {...kpi} />
        ))}
      </div>

      <DashboardTabs />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <EventCalendar />
          </div>
          <RecentEnrollments />
        </div>
        
        <div className="space-y-6">
          <UpcomingExams />
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <NewsFeed />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <AdminActions />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
