import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUsers,
  FiBook,
  FiCalendar,
  FiDollarSign,
  FiClipboard,
  FiPieChart,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
} from 'react-icons/fi';
import AttendanceChart from './AttendanceChart';

// --- Reusable Components ---
const StatCard = ({ name, value, icon, change, changeType }) => (
  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-blue-500 transition-colors">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-400">{name}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <div className="p-2 bg-blue-500 bg-opacity-20 rounded-lg text-blue-400">
        {icon}
      </div>
    </div>
    {change && (
      <p className={`text-xs mt-2 ${changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
        {change} from last month
      </p>
    )}
  </div>
);

const EventCard = ({ title, date, time, location }) => (
  <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-colors">
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-medium text-gray-100">{title}</h3>
        <p className="text-sm text-gray-400 mt-1">{date} • {time}</p>
        <p className="text-sm text-gray-500 mt-1">{location}</p>
      </div>
      <button className="text-blue-400 hover:text-blue-300">
        <FiArrowRight />
      </button>
    </div>
  </div>
);

const QuickAction = ({ icon, label, color, onClick }) => {
  const colorClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600',
    purple: 'bg-purple-500 hover:bg-purple-600',
    green: 'bg-green-500 hover:bg-green-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600',
  };

  return (
    <button
      onClick={onClick}
      className={`${colorClasses[color]} text-white p-4 rounded-xl flex flex-col items-center justify-center h-24 transition-colors`}
    >
      <span className="text-xl mb-1">{icon}</span>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

// --- Custom Calendar Component ---
const CalendarDisplay = ({ date, onChange, events = [] }) => {
  const eventDates = events.map(event => new Date(event.date).toDateString());
  
  // Calendar logic here...
  
  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">
          {date.toLocaleString('default', { month: 'long' })} {date.getFullYear()}
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => onChange(new Date(date.getFullYear(), date.getMonth() - 1, 1))}
            className="p-1 hover:bg-gray-700 rounded"
          >
            &lt;
          </button>
          <button 
            onClick={() => onChange(new Date(date.getFullYear(), date.getMonth() + 1, 1))}
            className="p-1 hover:bg-gray-700 rounded"
          >
            &gt;
          </button>
        </div>
      </div>
      {/* Calendar grid would go here */}
    </div>
  );
};

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [pendingClubs, setPendingClubs] = useState([
    { id: 1, name: 'Photography Club', proposer: 'Jane Smith', date: '2025-09-19' },
    { id: 2, name: 'Chess Club', proposer: 'Mike Johnson', date: '2025-09-18' },
  ]);

  const stats = [
    { id: 1, name: 'Total Students', value: '1,234', icon: <FiUsers />, change: '+12%', changeType: 'increase' },
    { id: 2, name: 'Total Teachers', value: '42', icon: <FiUsers />, change: '+2', changeType: 'increase' },
    { id: 3, name: 'Attendance', value: '94.5%', icon: <FiClipboard />, change: '+2.3%', changeType: 'increase' },
    { id: 4, name: 'Upcoming Events', value: '5', icon: <FiCalendar /> },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Parent-Teacher Meeting', date: 'Sep 25, 2025', time: '2:00 PM', location: 'School Auditorium' },
    { id: 2, title: 'Science Fair', date: 'Sep 28, 2025', time: '9:00 AM', location: 'Science Wing' },
    { id: 3, title: 'Sports Day', date: 'Sep 30, 2025', time: '8:00 AM', location: 'School Ground' },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'submitted assignment', time: '10 minutes ago', avatar: 'JD' },
    { id: 2, user: 'Sarah Wilson', action: 'joined the class', time: '1 hour ago', avatar: 'SW' },
    { id: 3, user: 'Mike Johnson', action: 'completed the quiz', time: '2 hours ago', avatar: 'MJ' },
  ];

  const handleQuickAction = (action) => {
    alert(`Navigating to ${action.label} page.`);
  };

  const handleApproveClub = (id) => {
    setPendingClubs(pendingClubs.filter(club => club.id !== id));
  };

  const handleRejectClub = (id) => {
    setPendingClubs(pendingClubs.filter(club => club.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6 md:p-8 lg:p-10 font-sans">
      {/* Header */}
      <header className="flex items-center justify-between pb-6 md:pb-8 border-b border-gray-800 mb-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-100 tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-400 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <button className="p-3 rounded-full hover:bg-gray-800 transition-colors duration-200 text-gray-400">
          <FiCalendar className="h-6 w-6" />
        </button>
      </header>

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Left/Main Column */}
        <div className="md:col-span-2 lg:col-span-3 space-y-6">
          {/* Stats Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(stat => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </section>

          {/* Attendance Chart */}
          <section className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-100">Attendance Overview</h2>
              <select className="bg-gray-700 text-gray-300 rounded-lg py-2 px-3 text-sm border-none focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer">
                <option>This Month</option>
                <option>Last Month</option>
                <option>Last 3 Months</option>
              </select>
            </div>
            <div className="h-72">
              <AttendanceChart />
            </div>
          </section>

          {/* Quick Actions */}
          <section className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-100">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <FiUsers />, label: 'Add Student', color: 'blue' },
                { icon: <FiBook />, label: 'Create Class', color: 'purple' },
                { icon: <FiDollarSign />, label: 'Record Payment', color: 'green' },
                { icon: <FiClipboard />, label: 'View Reports', color: 'yellow' },
              ].map((action, index) => (
                <QuickAction key={index} {...action} onClick={() => handleQuickAction(action)} />
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar Column */}
        <aside className="md:col-span-1 lg:col-span-1 space-y-6">
          {/* Custom Calendar */}
          <section className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-100 mb-4">Calendar</h2>
            <CalendarDisplay 
              date={selectedDate} 
              onChange={setSelectedDate} 
              events={upcomingEvents} 
            />
          </section>

          {/* Upcoming Events */}
          <section className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-100">Upcoming Events</h2>
              <Link to="/calendar" className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200">
                View All <FiArrowRight className="inline-block ml-1" />
              </Link>
            </div>
            <div className="space-y-4">
              {upcomingEvents.map(event => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          </section>

          {/* Club Approval */}
          <section className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-100 mb-4">Pending Club Approvals</h2>
            {pendingClubs.length > 0 ? (
              <div className="space-y-4">
                {pendingClubs.map(club => (
                  <div key={club.id} className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-100">{club.name}</p>
                      <p className="text-sm text-gray-400">by {club.proposer}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleApproveClub(club.id)}
                        className="text-green-500 hover:text-green-400 transition-colors"
                        title="Approve"
                      >
                        <FiCheckCircle className="h-6 w-6" />
                      </button>
                      <button 
                        onClick={() => handleRejectClub(club.id)}
                        className="text-red-500 hover:text-red-400 transition-colors"
                        title="Reject"
                      >
                        <FiXCircle className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No pending approvals.</p>
            )}
          </section>
        </aside>
      </main>
    </div>
  );
};

export default Dashboard;