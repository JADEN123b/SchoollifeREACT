import React from "react";
import {
  FaUsers,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaBook,
} from "react-icons/fa";
import { FiTrendingUp, FiArrowUpRight } from "react-icons/fi";
import { Routes, Route } from "react-router-dom";
import "../assets/Styles/DashboardLayout.css";
import Students from "./components/Students";

const AdminDashboard = () => {
  // Sample data - replace with actual data from your backend
  const stats = [
    {
      title: "Total Students",
      value: "1,254",
      change: "+12.5%",
      isPositive: true,
      icon: <FaGraduationCap className="card-icon students" />,
    },
    {
      title: "Total Teachers",
      value: "86",
      change: "+5.2%",
      isPositive: true,
      icon: <FaChalkboardTeacher className="card-icon teachers" />,
    },
    {
      title: "Active Courses",
      value: "42",
      change: "+3.1%",
      isPositive: true,
      icon: <FaBook className="card-icon courses" />,
    },
    {
      title: "Attendance Today",
      value: "92%",
      change: "-2.1%",
      isPositive: false,
      icon: <FaUsers className="card-icon attendance" />,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      user: "John Doe",
      action: "added a new course",
      time: "5 min ago",
    },
    {
      id: 2,
      user: "Jane Smith",
      action: "updated student records",
      time: "15 min ago",
    },
    {
      id: 3,
      user: "Mike Johnson",
      action: "uploaded assignment",
      time: "1 hour ago",
    },
    {
      id: 4,
      user: "Sarah Williams",
      action: "sent a message",
      time: "2 hours ago",
    },
    {
      id: 5,
      user: "David Brown",
      action: "completed a quiz",
      time: "3 hours ago",
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <div className="date-picker">
          <span>Last 7 days</span>
          <FiArrowUpRight className="text-blue-400" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-cards">
        {stats.map((stat, index) => (
          <div className="card" key={index}>
            <div className="card-header">
              <h3>{stat.title}</h3>
              {stat.icon}
            </div>
            <p>{stat.value}</p>
            <div
              className={`card-footer ${
                stat.isPositive ? "positive" : "negative"
              }`}
            >
              <FiTrendingUp className="mr-1" />
              <span className="font-medium">{stat.change}</span>
              <span className="text-gray-400 ml-1">vs last week</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Activities</h2>
          <button className="btn-text">View All</button>
        </div>
        <div className="activities-list">
          {recentActivities.map((activity) => (
            <div className="activity-item hover:bg-gray-700 transition-colors" key={activity.id}>
              <div className="activity-avatar bg-blue-500 text-white">{activity.user.charAt(0)}</div>
              <div className="activity-details">
                <p className="text-gray-200">
                  <strong className="text-white">{activity.user}</strong> {activity.action}
                </p>
                <span className="activity-time text-gray-400">{activity.time}</span>
              </div>
              <button className="btn-icon hover:bg-gray-600">
                <FiArrowUpRight className="text-gray-400 hover:text-blue-400" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Quick Actions</h2>
        </div>
        <div className="quick-actions grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="action-btn bg-blue-600 hover:bg-blue-700 transition-colors">
            <FaUsers className="action-icon text-blue-200" />
            <span>Add New User</span>
          </button>
          <button className="action-btn bg-green-600 hover:bg-green-700 transition-colors">
            <FaBook className="action-icon text-green-200" />
            <span>Create Course</span>
          </button>
          <button className="action-btn bg-purple-600 hover:bg-purple-700 transition-colors">
            <FaCalendarAlt className="action-icon text-purple-200" />
            <span>Schedule Event</span>
          </button>
        </div>
      </div>

      <Routes>
        {/* Other routes */}
        <Route path="students" element={<Students />} />
      </Routes>
    </div>
  );
};

export default AdminDashboard;
