import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from "./LandingPage";
import Login from "./Login";
import DashboardLayout from "./components/DashboardLayout";
import Teachers from "./components/Teachers";
import Students from "./components/Students";
import TeacherStudents from "./pages/teacher/Student1";
import Dashboard from "./components/Dashboard";
import Classes from "./components/ClassesFixed";
import Attendance from "./components/Attendance";
import Reports from "./components/Reports";
import Finance from "./components/Finance";
import Exams from "./components/Exams";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./Teachersdashboard";
import Overview from "./pages/student/Overview";
import DashboardOverview from "./pages/teacher/DashboardOverview";
import Schedule from "./pages/student/Schedule";
import Courses from "./pages/student/Courses";
import Grades from "./pages/student/Grades";
import StudentEvents from "./pages/student/Events";
import Clubs from "./pages/student/Clubs";
import Teachers2 from "./pages/student/Teachers2";
import TestStyles from "./components/TestStyles";
import Events from "./components/Events";
import CreateEvent from "./components/CreateEvent";
// Teacher dashboard components are now self-contained in Teachersdashboard.jsx
import "./App.css";
import "../src/assets/Styles/style.css";

// Set viewport meta tag for proper scaling
const setViewport = () => {
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) {
    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
  }
};

function AppContent() {
  useEffect(() => {
    setViewport();
    // Add resize handler to adjust scaling on orientation changes
    const handleResize = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <LandingPage />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/student-dashboard",
      element: <StudentDashboard><Outlet /></StudentDashboard>,
      children: [
        {
          index: true,
          element: <Navigate to="overview" replace />,
        },
        {
          path: "overview",
          element: <Overview />,
        },
        {
          path: "schedule",
          element: <Schedule />,
        },
        {
          path: "courses",
          element: <Courses />,
        },
        {
          path: "grades",
          element: <Grades />,
        },
        {
          path: "events",
          element: <Events />,
        },
        {
          path: "clubs",
          element: <Clubs />,
        },
        {
          path: "teachers",
          element: <Teachers2/>,
        },
      ],
    },
    {
      path: "/teacher-dashboard",
      element: <TeacherDashboard><Outlet /></TeacherDashboard>,
      children: [
        {
          index: true,
          element: <DashboardOverview />,
        },
        {
          path: "students",
          element: <TeacherStudents />,
        },
        {
          path: "classes",
          element: <Classes />,
        },
        {
          path: "assignments",
          element: <div>Assignments Component</div>,
        },
        {
          path: "grades",
          element: <div>Grades Component</div>,
        },
        {
          path: "settings",
          element: <div>Settings Component</div>,
        },
        {
          path: "events",
          children: [
            {
              index: true,
              element: <Events />,
            },
            {
              path: "create",
              element: <CreateEvent />,
            },
          ],
        },
        {
          path: "clubs",
          element: <div>Clubs Management</div>,
        },
        {
          path: "news",
          element: <div>News Management</div>,
        },
        {
          path: "*",
          element: <Navigate to="/teacher-dashboard" replace />
        }
      ],
    },
    
    {
      path: "/admin",
      element: <DashboardLayout><Outlet /></DashboardLayout>,
      children: [
        {
          index: true,
          element: <Navigate to="dashboard" replace />
        },
        {
          path: "dashboard",
          element: <Dashboard />,
        },
        {
          path: "students",
          element: <Students />,
        },
        {
          path: "teachers",
          element: <Teachers />,
        },
        {
          path: "classes",
          element: <Classes />,
        },
        {
          path: "attendance",
          element: <Attendance />,
        },
        {
          path: "messages",
          element: <div>Messages Component</div>,
        },
        {
          path: "reports",
          element: <Reports />,
        },
        {
          path: "finance",
          element: <Finance />,
        },
        {
          path: "exams",
          element: <Exams />,
        },
        {
          path: "settings",
          element: <div>Settings Component</div>,
        },
        {
          path: "events",
          children: [
            {
              index: true,
              element: <Events />,
            },
            {
              path: "create",
              element: <CreateEvent />,
            },
          ],
        },
        {
          path: "clubs",
          element: <div>Clubs Management</div>,
        },
        {
          path: "news",
          element: <div>News Management</div>,
        },
      ],
    },
    {
      path: "/test-styles",
      element: <TestStyles />,
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ]);

  return <RouterProvider router={router} />;
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
