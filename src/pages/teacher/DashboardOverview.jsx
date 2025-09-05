import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';

// --- Dummy Data ---
// This data will be used to populate the charts. In a real application, you would fetch this from an API.
const classPerformanceData = [
  { name: 'Math', performance: 85 },
  { name: 'Science', performance: 70 },
  { name: 'English', performance: 92 },
  { name: 'History', performance: 78 },
];

const studentAttendanceData = [
  { name: 'Present', value: 90 },
  { name: 'Late', value: 5 },
  { name: 'Absent', value: 5 },
];

const averageGradesData = [
  { name: 'Oct 20', grade: 75 },
  { name: 'Oct 21', grade: 82 },
  { name: 'Oct 22', grade: 88 },
  { name: 'Oct 23', grade: 79 },
  { name: 'Oct 24', grade: 90 },
  { name: 'Oct 25', grade: 85 },
  { name: 'Oct 26', grade: 95 },
  { name: 'Oct 27', grade: 80 },
];

const activityData = [
  { type: 'submission', text: 'Alex Johnson submitted "Algebra Homework"', time: '2 mins ago' },
  { type: 'grade', text: 'Graded "English Essay" for Jane Smith', time: '1 hour ago' },
  { type: 'announcement', text: 'School-wide assembly at 10 AM tomorrow', time: '3 hours ago' },
  { type: 'message', text: 'New message from Sarah Miller\'s parent', time: '1 day ago' },
  { type: 'submission', text: 'Chris Evans submitted "Science Project"', time: '2 days ago' },
];

const PIE_CHART_COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

// A reusable component for the KPI cards
const KpiCard = ({ title, value, unit }) => (
  <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
    <p className="text-gray-400">{title}</p>
    <h2 className="text-3xl font-bold text-blue-400 mt-2">{value} <span className="text-xl font-normal">{unit}</span></h2>
  </div>
);

const DashboardOverview = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    alert(`You clicked on day ${date}`);
  };

  const handleButtonClick = (action) => {
    alert(`Button clicked: ${action}`);
  };

  return (
    <div className="p-8 text-gray-100">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
        <KpiCard title="Total Students" value="4545" />
        <KpiCard title="Active Classes" value="3999" />
        <KpiCard title="Pending Assignments" value="21590" />
        <KpiCard title="Unread Messages" value="27" unit="unr." />
        <KpiCard title="Graded" value="2140" />
      </div>

      {/* Main Content: Charts & Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Class Performance Chart */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-200">Class Performance by</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={classPerformanceData}>
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }} contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                <Legend />
                <Bar dataKey="performance" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Student Attendance & Average Grade Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student Attendance Chart */}
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-gray-200">Student Attendance</h3>
              <div className="flex justify-center items-center h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={studentAttendanceData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      label
                    >
                      {studentAttendanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Average Grades Chart */}
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-gray-200">Average Grades</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={averageGradesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                  <Line type="monotone" dataKey="grade" stroke="#82ca9d" strokeWidth={2} dot={{ fill: '#82ca9d' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Calendar, Quick Actions, and Recent Activity */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-200">Calendar</h3>
            <div className="grid grid-cols-7 text-center text-gray-400 text-sm">
              <div className="font-bold">S</div>
              <div className="font-bold">M</div>
              <div className="font-bold">T</div>
              <div className="font-bold">W</div>
              <div className="font-bold">T</div>
              <div className="font-bold">F</div>
              <div className="font-bold">S</div>
            </div>
            <div className="grid grid-cols-7 text-center mt-2">
              {[...Array(30).keys()].map(day => (
                <div
                  key={day}
                  onClick={() => handleDateClick(day + 1)}
                  className={`py-2 cursor-pointer transition ${selectedDate === day + 1 ? 'bg-blue-600 text-white rounded-full' : 'text-gray-200 hover:bg-gray-700 rounded-full'}`}
                >
                  {day + 1}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-200">Quick Actions</h3>
            <div className="space-y-4">
              <button onClick={() => handleButtonClick('Create New Assignment')} className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 transition">Create New Assignment</button>
              <button onClick={() => handleButtonClick('Send Message')} className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 transition">Send Message</button>
              <button onClick={() => handleButtonClick('View Gradebook')} className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 transition">View Gradebook</button>
              <button onClick={() => handleButtonClick('Generate Report')} className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 transition">Generate Report</button>
            </div>
          </div>

          {/* New Recent Activity Component */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-200">Recent Activity</h3>
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {activityData.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {/* Activity Icon */}
                    {activity.type === 'submission' && (
                      <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4h12V3a1 1 0 10-2 0v1H6V3a1 1 0 10-2 0v1zm-2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V9zm2 10V9h12v10H4z" /></svg>
                    )}
                    {activity.type === 'grade' && (
                      <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 9a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" /></svg>
                    )}
                    {activity.type === 'announcement' && (
                      <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 11a1 1 0 112 0v1a1 1 0 11-2 0v-1z" /></svg>
                    )}
                    {activity.type === 'message' && (
                      <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a1 1 0 00-1 1v6a1 1 0 102 0V6a1 1 0 00-1-1zm0 10a1 1 0 100 2 1 1 0 000-2z" /></svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-200">{activity.text}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;