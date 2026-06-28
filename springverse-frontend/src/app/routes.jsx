import { createBrowserRouter } from "react-router-dom";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AppLayout from "../layouts/AppLayout";

// Public pages
import Landing from "../pages/public/Landing";
import Login from "../pages/public/Login";

// Protected pages
import Dashboard from "../pages/app/Dashboard";
import Courses from "../pages/app/Courses";
import CourseDetails from "../pages/app/CourseDetails";
import LearningWorkspace from "../pages/app/LearningWorkspace";
import Roadmap from "../pages/app/Roadmap";
import Leaderboard from "../pages/app/Leaderboard";
import CreateCourse from "../pages/app/CreateCourse";

// IDE
import IDELayout from "../IDE/layouts/MainLayout";

// Auth
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

const router = createBrowserRouter([
  
  // ✅ PUBLIC ROUTES
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <Landing />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // ✅ PROTECTED ROUTES
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/courses/:id",
        element: <CourseDetails />,
      },
      {
        path: "/learn/:courseId",
        element: <LearningWorkspace />,
      },
      {
        path: "/roadmap",
        element: <Roadmap />,
      },
      {
        path: "/leaderboard",
        element: <Leaderboard />,
      },
      
    {
    path: "/create-course",
    element: <CreateCourse />,
    }

    ],
  },

  // ✅ IDE ROUTE (Protected)
  {
    path: "/ide",
    element: (
      <ProtectedRoute>
        <IDELayout />
      </ProtectedRoute>
    ),
  },

  // ✅ FALLBACK
  {
    path: "*",
    element: <h1 style={{ padding: "2rem" }}>404 - Page Not Found</h1>,
  },
]);

export default router;