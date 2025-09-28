import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { 
  FaChalkboardTeacher, 
  FaClipboardList, 
  FaSignOutAlt,
  FaBook,
  FaGraduationCap,
  FaUserGraduate,
  FaCog,
  FaBars,
  FaTimes,
  FaUser
} from 'react-icons/fa';
import { FaMessage } from 'react-icons/fa6';

const TeacherDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (user?.role !== 'teacher') {
      switch(user?.role) {
        case 'student':
          navigate('/student-dashboard');
          break;
        case 'admin':
          navigate('/admin');
          break;
        default:
          navigate('/');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated || user?.role !== 'teacher') {
    return null;
  }

  const navItems = [
    { to: "/teacher-dashboard", icon: <FaClipboardList />, label: "Dashboard" },
    { to: "/teacher-dashboard/students", icon: <FaUserGraduate />, label: "Students" },
    { to: "/teacher-dashboard/classes", icon: <FaBook />, label: "Classes" },
    { to: "/teacher-dashboard/assignments", icon: <FaClipboardList />, label: "Assignments" },
    { to: "/teacher-dashboard/grades", icon: <FaGraduationCap />, label: "Grades" },
    { to: "/teacher-dashboard/messages", icon: <FaMessage />, label: "Messages" },
    { to: "/teacher-dashboard/profile", icon: <FaUser />, label: "My Profile" },
    { to: "/teacher-dashboard/settings", icon: <FaCog />, label: "Settings" },
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-900 text-gray-100">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-zinc-800 border-b border-gray-700">
        <div className="flex items-center">
          <FaChalkboardTeacher className="h-6 w-6 text-blue-500 mr-2" />
          <span className="font-semibold">Teacher Portal</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-700"
        >
          {isMobileMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
        </button>
      </header>

      {/* Sidebar - Hidden on mobile unless toggled */}
      <aside className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:block w-full md:w-64 bg-zinc-800 p-4 flex flex-col fixed md:static inset-0 z-40`}>
        <div className="flex justify-between items-center p-4 mb-6 text-blue-500 border-b border-gray-700 md:border-none">
          <div className="flex items-center">
            <FaChalkboardTeacher className="h-8 w-8 mr-3" />
            <span className="text-xl font-semibold hidden md:block">Teacher Portal</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden p-2 text-gray-400 hover:text-white"
          >
            <FaTimes className="h-5 w-5" />
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link 
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center p-3 rounded-lg ${
                    location.pathname === item.to || 
                    (item.to !== '/teacher-dashboard' && location.pathname.startsWith(item.to))
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-4 border-t border-gray-700">
            <button
              onClick={handleLogout}
              className="w-full flex items-center p-3 text-red-400 hover:bg-red-900/50 rounded-lg"
            >
              <FaSignOutAlt className="mr-3" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>
      
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-auto bg-gray-900 text-gray-100 pt-16 md:pt-0">
        <div className="p-4 md:p-6">
          <Outlet />
        </div>
      </main>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-zinc-800 border-t border-gray-700 flex justify-around py-2 z-50">
        {navItems.slice(0, 4).map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center p-2 text-xs ${
              location.pathname === item.to || 
              (item.to !== '/teacher-dashboard' && location.pathname.startsWith(item.to))
                ? 'text-blue-400' 
                : 'text-gray-400'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="mt-1">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default TeacherDashboard;