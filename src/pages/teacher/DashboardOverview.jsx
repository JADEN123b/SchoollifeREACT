import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';

// --- Dummy Data ---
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
const KpiCard = ({ title, value, unit, compact }) => (
  <div className={`bg-gray-800 rounded-xl shadow-lg p-2 md:p-3 ${compact ? 'text-xs md:text-sm' : ''}`}>
    <p className="text-gray-400 truncate">{title}</p>
    <h2 className={`${compact ? 'text-base md:text-lg' : 'text-2xl md:text-3xl'} font-bold text-blue-400 mt-1`}>
      {value} {unit && <span className="text-xs md:text-sm font-normal">{unit}</span>}
    </h2>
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
    <div className="p-2 md:p-4 text-gray-100">
      {/* KPI Cards - Responsive grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3 mb-3">
        <KpiCard title="Students" value="1,245" compact />
        <KpiCard title="Classes" value="8" compact />
        <KpiCard title="Assignments" value="24" compact />
        <KpiCard title="Messages" value="12" compact />
        <KpiCard title="Graded" value="89%" compact />
      </div>

      {/* Main Content */}
      <div className="space-y-3 md:space-y-4">
        {/* Class Performance Chart */}
        <div className="bg-gray-800 p-3 md:p-4 rounded-xl shadow">
          <h3 className="text-sm md:text-base font-semibold mb-2 text-gray-200">Class Performance</h3>
          <div className="h-48 md:h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformanceData}>
                <XAxis 
                  dataKey="name" 
                  stroke="#6b7280" 
                  fontSize={window.innerWidth < 768 ? 10 : 12} 
                  tick={{ fill: '#9ca3af' }}
                />
                <YAxis 
                  stroke="#6b7280" 
                  fontSize={window.innerWidth < 768 ? 10 : 12} 
                  width={window.innerWidth < 768 ? 20 : 30}
                  tick={{ fill: '#9ca3af' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '0.5rem',
                    fontSize: '12px',
                    padding: '8px 12px'
                  }} 
                  cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                />
                <Bar 
                  dataKey="performance" 
                  fill="#8884d8" 
                  radius={[4, 4, 0, 0]} 
                  barSize={window.innerWidth < 768 ? 30 : 40} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {/* Student Attendance */}
          <div className="bg-gray-800 p-3 md:p-4 rounded-xl shadow">
            <h3 className="text-sm md:text-base font-semibold mb-2 text-gray-200">Attendance</h3>
            <div className="h-48 md:h-56 flex flex-col md:flex-row items-center">
              <div className="w-full md:w-1/2 h-32 md:h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={studentAttendanceData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={window.innerWidth < 768 ? 50 : 60}
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {studentAttendanceData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} 
                        />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1f2937', 
                        border: '1px solid #374151',
                        borderRadius: '0.5rem',
                        fontSize: '12px',
                        padding: '8px 12px'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full md:w-1/2 mt-4 md:mt-0 md:pl-4">
                <div className="space-y-3">
                  {studentAttendanceData.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-2" 
                        style={{ backgroundColor: PIE_CHART_COLORS[index] }}
                      />
                      <span className="text-xs md:text-sm text-gray-300">
                        {item.name}: {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Average Grades */}
          <div className="bg-gray-800 p-3 md:p-4 rounded-xl shadow">
            <h3 className="text-sm md:text-base font-semibold mb-2 text-gray-200">Average Grades</h3>
            <div className="h-48 md:h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={averageGradesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#6b7280" 
                    fontSize={window.innerWidth < 768 ? 10 : 11}
                    tick={{ fill: '#9ca3af' }}
                  />
                  <YAxis 
                    stroke="#6b7280" 
                    fontSize={window.innerWidth < 768 ? 10 : 11}
                    width={window.innerWidth < 768 ? 25 : 30}
                    tick={{ fill: '#9ca3af' }}
                    domain={[70, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '0.5rem',
                      fontSize: '12px',
                      padding: '8px 12px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="grade" 
                    stroke="#82ca9d" 
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#82ca9d' }}
                    activeDot={{ r: 5, fill: '#82ca9d' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 p-3 md:p-4 rounded-xl shadow">
          <h3 className="text-sm md:text-base font-semibold mb-3 text-gray-200">Recent Activity</h3>
          <div className="space-y-3">
            {activityData.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'submission' ? 'bg-blue-500' :
                  activity.type === 'grade' ? 'bg-green-500' :
                  activity.type === 'announcement' ? 'bg-yellow-500' : 'bg-purple-500'
                }`}>
                  {activity.type === 'submission' ? '📝' :
                   activity.type === 'grade' ? '📊' :
                   activity.type === 'announcement' ? '📢' : '✉️'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm text-gray-300 truncate">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;