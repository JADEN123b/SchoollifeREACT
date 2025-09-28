import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaUsers,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaBook,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaHome,
  FaClipboardCheck,
  FaFileInvoiceDollar,
  FaChartLine,
  FaCog
} from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';
import DarkAttendanceChart from '../components/DarkAttendanceChart';
import "../assets/Styles/DashboardLayout.css";

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaHome />, path: '/admin' },
    { id: 'students', label: 'Students', icon: <FaGraduationCap />, path: '/admin/students' },
    { id: 'teachers', label: 'Teachers', icon: <FaChalkboardTeacher />, path: '/admin/teachers' },
    { id: 'classes', label: 'Classes', icon: <FaBook />, path: '/admin/classes' },
    { id: 'attendance', label: 'Attendance', icon: <FaClipboardCheck />, path: '/admin/attendance' },
    { id: 'finance', label: 'Finance', icon: <FaFileInvoiceDollar />, path: '/admin/finance' },
    { id: 'reports', label: 'Reports', icon: <FaChartLine />, path: '/admin/reports' },
    { id: 'settings', label: 'Settings', icon: <FaCog />, path: '/admin/settings' },
  ];

  // Close sidebar when route changes
  React.useEffect(() => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  return (
    <div className="admin-dashboard">
      {/* Mobile menu button */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-md shadow-md"
      >
        <FiMenu className="text-white" />
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>SchoolLife</h2>
        </div>
        <nav>
          <ul>
            {navItems.map((item) => (
              <li 
                key={item.id}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Top navigation */}
        <header className="dashboard-header">
          <div className="header-content">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input type="text" placeholder="Search..." />
            </div>
            <div className="header-actions">
              <button className="notification-btn">
                <FaBell />
                <span className="notification-badge"></span>
              </button>
              <div className="user-info">
                <span>Welcome, Admin</span>
                <div className="user-avatar">
                  <FaUserCircle />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="content-wrapper">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DarkAttendanceChart />
            </div>
            {/* Add more dashboard widgets here */}
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
