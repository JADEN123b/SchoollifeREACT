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
import Settings from "./components/Settings";
import Events from "./components/Events";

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
          path: "settings",
          element: <Settings />,
        },
        {
          path: "",
          element: <Navigate to="/admin/dashboard" replace />,
        },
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
