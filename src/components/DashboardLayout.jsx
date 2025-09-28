import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiBook, 
  FiClipboard,
  FiFileText,
  FiDollarSign,
  FiPieChart,
  FiSettings,
  FiMenu,
  FiSearch,
  FiBell,
  FiUser,
  FiChevronDown,
  FiLogOut,
  FiCalendar
} from 'react-icons/fi';
import '../assets/Styles/DashboardLayout.css';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FiHome />, path: '/admin/dashboard' },
    { id: 'students', label: 'Students', icon: <FiUsers />, path: '/admin/students' },
    { id: 'teachers', label: 'Teachers', icon: <FiUser />, path: '/admin/teachers' },
    { id: 'classes', label: 'Classes', icon: <FiBook />, path: '/admin/classes' },
    { id: 'attendance', label: 'Attendance', icon: <FiClipboard />, path: '/admin/attendance' },
    { id: 'exams', label: 'Exams', icon: <FiFileText />, path: '/admin/exams' },
    { id: 'reports', label: 'Reports', icon: <FiPieChart />, path: '/admin/reports' },
    { id: 'finance', label: 'Finance', icon: <FiDollarSign />, path: '/admin/finance' },
    { id: 'events', label: 'Events', icon: <FiCalendar />, path: '/admin/events' },
    { id: 'settings', label: 'Settings', icon: <FiSettings />, path: '/admin/settings' },
  ];

  // Close sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const handleLogout = () => {
    // Handle logout logic here
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
      {/* Top Navigation */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <button
              type="button"
              className="text-gray-400 hover:text-white focus:outline-none lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <FiMenu className="h-6 w-6" />
            </button>
            <div className="ml-4 flex items-center">
              <h1 className="text-xl font-bold text-white">SchoolLife</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-white focus:outline-none">
              <FiBell className="h-6 w-6" />
            </button>
            
            <div className="relative">
              <button
                type="button"
                className="flex items-center space-x-2 max-w-xs rounded-full focus:outline-none"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                  JD
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-300">
                  John Doe
                </span>
                <FiChevronDown className="hidden md:block h-4 w-4 text-gray-400" />
              </button>
              
              {userMenuOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                  <div className="py-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 flex items-center"
                    >
                      <FiLogOut className="mr-2" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-40 w-64 transform ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } bg-gray-800 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0`}
        >
          <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto py-4">
              <nav className="space-y-1 px-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={({ isActive }) =>
                      `group flex items-center px-4 py-3 text-sm font-medium rounded-lg ${
                        isActive
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`
                    }
                  >
                    <span className="mr-3 text-lg">{item.icon}</span>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
            
            <div className="p-4 border-t border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                  JD
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-200">John Doe</p>
                  <p className="text-xs text-gray-400">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto focus:outline-none">
          <main className="min-h-full">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;