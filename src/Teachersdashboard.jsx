import React, { useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { 
  FaChalkboardTeacher, 
  FaClipboardList, 
  FaSignOutAlt,
  FaBook,
  FaGraduationCap,
  FaUserGraduate,
  FaCog
} from 'react-icons/fa';

const TeacherDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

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

  if (!isAuthenticated || user?.role !== 'teacher') {
    return null;
  }
  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-800 p-4 flex flex-col">
        <div className="p-4 mb-6 text-blue-500">
          <FaChalkboardTeacher className="h-8 w-8 mx-auto" />
        </div>
        
        <nav className="flex-1">
          <ul className="space-y-2">
            <li>
              <Link 
                to="/teacher-dashboard" 
                className={`flex items-center p-3 rounded-lg ${
                  location.pathname === '/teacher-dashboard' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FaClipboardList className="mr-3" />
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/teacher-dashboard/students" 
                className={`flex items-center p-3 rounded-lg ${
                  location.pathname.includes('/students') 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FaUserGraduate className="mr-3" />
                <span>Students</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/teacher-dashboard/classes" 
                className={`flex items-center p-3 rounded-lg ${
                  location.pathname.includes('/classes') 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FaBook className="mr-3" />
                <span>Classes</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/teacher-dashboard/assignments" 
                className={`flex items-center p-3 rounded-lg ${
                  location.pathname.includes('/assignments') 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FaClipboardList className="mr-3" />
                <span>Assignments</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/teacher-dashboard/grades" 
                className={`flex items-center p-3 rounded-lg ${
                  location.pathname.includes('/grades') 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FaGraduationCap className="mr-3" />
                <span>Grades</span>
              </Link>
            </li>
          </ul>

          <div className="mt-8 pt-4 border-t border-gray-700">
            <Link 
              to="/teacher-dashboard/settings" 
              className="flex items-center p-3 text-gray-300 hover:bg-gray-700 rounded-lg"
            >
              <FaCog className="mr-3" />
              <span>Settings</span>
            </Link>
            <Link 
              to="/login" 
              className="flex items-center p-3 text-red-400 hover:bg-red-900/50 rounded-lg"
              onClick={() => {}}
            >
              <FaSignOutAlt className="mr-3" />
              <span>Logout</span>
            </Link>
          </div>
        </nav>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-auto bg-gray-900 text-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

export default TeacherDashboard;