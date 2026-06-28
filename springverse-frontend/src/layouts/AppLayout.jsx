import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import NotificationContainer from "../features/gamification/components/NotificationContainer";
import "./AppLayout.css";

export default function AppLayout() {
  const location = useLocation();

  const isLearningPage = location.pathname.startsWith("/learn/");

  return (
    <div className="app-layout-enhanced">
      <Navbar />

      <div className={`app-body-enhanced ${isLearningPage ? "learning-mode" : ""}`}>
        {!isLearningPage && <Sidebar />}

        <main className={`app-main ${isLearningPage ? "learning-main" : ""}`}>
          <Outlet />
        </main>
      </div>

      <NotificationContainer />
    </div>
  );
}