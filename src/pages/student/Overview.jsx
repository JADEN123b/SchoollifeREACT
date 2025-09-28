import React from 'react';
import { 
  FiBookOpen, 
  FiClipboard, 
  FiCalendar, 
  FiBell, 
  FiAward, 
  FiUser,
  FiCode,
  FiFilm,
  FiBriefcase,
  FiTrendingUp,
  FiPlusCircle,
  FiClock
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';

// --- Sample Data ---
const studentData = {
  name: "Jane Doe",
  gradeLevel: "10th",
  profilePic: "https://images.unsplash.com/photo-1531746020795-81432f919d74?auto=format&fit=crop&q=80&w=1780",
  academicProgress: [
    { name: 'Q1', grade: 85 },
    { name: 'Q2', grade: 88 },
    { name: 'Q3', grade: 91 },
    { name: 'Q4', grade: 93 },
  ],
  upcomingAssignments: [
    { id: 1, title: 'Algebra II Quiz', course: 'Mathematics', dueDate: 'Today, 11:59 AM' },
    { id: 2, title: 'History Essay Draft', course: 'US History', dueDate: 'Nov 5' },
    { id: 3, title: 'Physics Lab Report', course: 'Physics', dueDate: 'Nov 8' },
  ],
  myClubs: [
    { id: 'club1', name: 'Robotics Club', icon: <FiCode /> },
    { id: 'club2', name: 'Filmmaking Collective', icon: <FiFilm /> },
    { id: 'club3', name: 'Debate Society', icon: <FiBriefcase /> },
  ],
  notifications: [
    { id: 1, text: 'Your English grade has been updated to A.' },
    { id: 2, text: 'Science Fair registration is now open!' },
    { id: 3, text: 'School closed due to inclement weather.' },
  ],
};

const Overview = () => {
  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-8 font-sans text-gray-200">
      <div className="max-w-9xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white">Welcome back, {studentData.name.split(' ')[0]}!</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
              <FiBell className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2">
              <img 
                src={studentData.profilePic} 
                alt="Profile" 
                className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
              />
              <span className="hidden md:inline text-sm font-medium">{studentData.name}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {/* Courses Overview */}
              <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 hover:border-blue-500/30 transition-colors">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <FiBookOpen className="mr-3 text-blue-400" /> My Courses
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['Mathematics', 'English Literature', 'Biology', 'Physics', 'History', 'Chemistry'].map((course, index) => {
                    const progress = [85, 92, 78, 88, 95, 82][index];
                    const colors = ['blue', 'purple', 'green', 'yellow', 'pink', 'cyan'];
                    return (
                      <div key={index} className="p-4 bg-gray-700/50 rounded-xl flex items-center justify-between mb-3 last:mb-0 border border-gray-700 hover:border-blue-500/30 transition-colors">
                        <span className="font-medium text-white">{course}</span>
                        <div className="flex items-center space-x-3">
                          <span className={`text-sm font-semibold ${progress > 85 ? 'text-green-400' : 'text-yellow-400'}`}>
                            {progress}%
                          </span>
                          <div className="w-20 h-2 bg-gray-600 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full bg-${colors[index]}-500`} 
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Assignments Widget */}
              <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 hover:border-purple-500/30 transition-colors mt-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <FiClipboard className="mr-3 text-purple-400" /> Upcoming Assignments
                </h2>
                <ul className="space-y-3">
                  {studentData.upcomingAssignments.map((assignment, index) => {
                    const isToday = assignment.dueDate.includes('Today');
                    const isUrgent = assignment.dueDate.includes('Today') || assignment.dueDate.includes('Tomorrow');
                    
                    return (
                      <li 
                        key={assignment.id} 
                        className={`p-4 rounded-xl transition-all ${
                          isUrgent 
                            ? 'bg-gradient-to-r from-purple-900/30 to-purple-900/10 border border-purple-500/20' 
                            : 'bg-gray-700/50 border border-gray-700 hover:border-purple-500/30'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${
                              isUrgent ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-600/50 text-gray-400'
                            } flex items-center justify-center`}>
                              <FiClipboard size={18} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-white">{assignment.title}</h3>
                              <p className="text-sm text-gray-400">{assignment.course}</p>
                            </div>
                          </div>
                          <span className={`text-sm font-medium px-2.5 py-1 rounded-full ${
                            isToday 
                              ? 'bg-red-500/20 text-red-400' 
                              : isUrgent 
                                ? 'bg-yellow-500/20 text-yellow-400' 
                                : 'bg-gray-600/50 text-gray-400'
                          }`}>
                            {assignment.dueDate}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Academic Performance Chart */}
              <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 hover:border-blue-500/30 transition-colors mt-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <FiTrendingUp className="mr-3 text-blue-400" /> Academic Performance
                </h2>
                <div className="h-72 -mx-2 -mb-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={studentData.academicProgress}>
                      <defs>
                        <linearGradient id="gradeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#9CA3AF' }}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#9CA3AF' }}
                        domain={[80, 100]}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'rgba(17, 24, 39, 0.95)',
                          border: '1px solid #374151',
                          borderRadius: '0.5rem',
                          color: 'white'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="grade" 
                        stroke="#3b82f6" 
                        strokeWidth={3} 
                        dot={{ 
                          stroke: '#1d4ed8', 
                          strokeWidth: 2, 
                          r: 5,
                          fill: '#1e40af',
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="grade" 
                        fill="url(#gradeGradient)" 
                        fillOpacity={0.2} 
                        stroke="none"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-8">
              {/* Profile Card */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-4 border-gray-700 relative z-10">
                  <img 
                    src={studentData.profilePic} 
                    alt={studentData.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(studentData.name)}&background=1e40af&color=fff&size=128`;
                    }}
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{studentData.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{studentData.gradeLevel} Grade</p>
                <div className="flex justify-center space-x-3">
                  <div className="text-center">
                    <div className="text-white font-bold text-lg">12</div>
                    <div className="text-xs text-gray-400">Courses</div>
                  </div>
                  <div className="h-8 w-px bg-gray-700"></div>
                  <div className="text-center">
                    <div className="text-white font-bold text-lg">3.8</div>
                    <div className="text-xs text-gray-400">GPA</div>
                  </div>
                  <div className="h-8 w-px bg-gray-700"></div>
                  <div className="text-center">
                    <div className="text-white font-bold text-lg">94%</div>
                    <div className="text-xs text-gray-400">Attendance</div>
                  </div>
                </div>
              </div>
              
              {/* My Clubs Widget */}
              <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 hover:border-green-500/30 transition-colors">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center">
                  <FiAward className="mr-2 text-green-400" /> My Clubs & Activities
                </h2>
                <ul className="space-y-3">
                  {studentData.myClubs.map((club, index) => {
                    const colors = [
                      'bg-blue-500/10 text-blue-400 border-blue-500/20',
                      'bg-purple-500/10 text-purple-400 border-purple-500/20',
                      'bg-green-500/10 text-green-400 border-green-500/20'
                    ];
                    
                    return (
                      <li 
                        key={club.id} 
                        className="flex items-center p-3 rounded-xl bg-gray-700/50 border border-gray-700 hover:border-green-500/30 transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors[index % colors.length]} border`}>
                          {React.cloneElement(club.icon, { size: 18 })}
                        </div>
                        <div className="ml-3">
                          <div className="font-medium text-white">{club.name}</div>
                          <div className="text-xs text-gray-400">Active • Next meeting: Tomorrow</div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <button className="mt-4 w-full py-2 text-sm font-medium rounded-lg border border-dashed border-gray-600 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors flex items-center justify-center">
                  <FiPlusCircle className="mr-2" /> Join a Club
                </button>
              </div>

              {/* Notifications Widget */}
              <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 hover:border-yellow-500/30 transition-colors">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center">
                    <FiBell className="mr-2 text-yellow-400" /> Notifications
                  </h2>
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full">
                    {studentData.notifications.length} New
                  </span>
                </div>
                <ul className="space-y-3">
                  {studentData.notifications.map((notification, index) => (
                    <li 
                      key={notification.id} 
                      className="p-3 bg-gray-700/50 rounded-lg border border-gray-700 hover:border-yellow-500/30 transition-colors"
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                        </div>
                        <p className="ml-3 text-sm text-gray-200">{notification.text}</p>
                      </div>
                      <div className="mt-2 text-xs text-gray-400 flex items-center">
                        <FiClock className="mr-1" size={12} />
                        {index === 0 ? 'Just now' : `${index + 1}h ago`}
                      </div>
                    </li>
                  ))}
                </ul>
                <button className="mt-4 w-full py-2 text-sm font-medium rounded-lg bg-gray-700/50 text-gray-300 hover:bg-gray-700 transition-colors">
                  View All Notifications
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;