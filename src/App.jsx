import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import LandingPage from "./LandingPage";
import Login from "./Login";
import SchoolRegistration from "./pages/auth/SchoolRegistration";
import DashboardLayout from "./components/DashboardLayout";
import UniversityLayout from "./components/university/UniversityLayout";
import UniversityDashboard from "./components/university/UniversityDashboard";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Teachers from "./components/Teachers";
import Classes from "./components/Classes";
import Attendance from "./components/Attendance";
import Reports from "./components/Reports";
import Finance from "./components/Finance";
import Exams from "./components/Exams";
import Events from "./components/Events";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardOverview from "./pages/teacher/DashboardOverview";
import StudentsList from "./pages/teacher/StudentsList";
import Student1 from "./pages/teacher/Student1";
import Assignments from "./pages/teacher/Assignments";
import TeacherGrades from "./pages/teacher/Grades"; 
import Messages from "./pages/teacher/Messages";
import TeacherSettings from "./pages/teacher/Settings";
import TeacherProfile from "./pages/teacher/TeacherProfile";
import StudentDashboard from "./StudentDashboard"; 
import Overview from "./pages/student/Overview";
import Schedule from "./pages/student/Schedule";
import Courses from "./pages/student/Courses";
import StudentGrades from "./pages/student/Grades";
import StudentEvents from "./pages/student/Events";
import Clubs from "./pages/student/Clubs";
import StudentTeachers from "./pages/student/Teachers2";

// Set viewport meta tag for proper scaling
const setViewport = () => {
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) {
    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
  }
};

function App() {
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
      path: "/register",
      element: <SchoolRegistration />,
    },
    {
      path: "/admin",
      element: <DashboardLayout />,
      children: [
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
          path: "exams",
          element: <Exams />,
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
          path: "events",
          element: <Events />,
        },
        {
          path: "",
          element: <Navigate to="/admin/dashboard" replace />,
        },
      ],
    },
    {
      path: "/teacher-dashboard",
      element: <ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>,
      children: [
        { index: true, element: <Navigate to="/teacher-dashboard/overview" replace /> },
        { path: "overview", element: <DashboardOverview /> },
        { path: "students", element: <StudentsList /> },
        { path: "students/:id", element: <Student1 /> },
        { path: "assignments", element: <Assignments /> },
        { path: "grades", element: <TeacherGrades /> },
        { path: "messages", element: <Messages /> },
        { path: "profile", element: <TeacherProfile /> },
        { path: "settings", element: <TeacherSettings /> },
      ],
    },
    {
      path: "/student-dashboard",
      element: <ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>,
      children: [
        { index: true, element: <Navigate to="/student-dashboard/overview" replace /> },
        { path: "overview", element: <Overview /> },
        { path: "schedule", element: <Schedule /> },
        { path: "courses", element: <Courses /> },
        { path: "grades", element: <StudentGrades /> },
        { path: "events", element: <StudentEvents /> },
        { path: "clubs", element: <Clubs /> },
        { path: "teachers", element: <StudentTeachers /> },
      ],
    },
    {
      path: "/university",
      element: <UniversityLayout />,
      children: [
        {
          path: "",
          element: <UniversityDashboard />,
        },
        {
          path: "dashboard",
          element: <Navigate to="/university" replace />,
        },
        // Add more university-specific routes here as needed
        // Example:
        // {
        //   path: "courses",
        //   element: <UniversityCourses />,
        // },
      ],
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
