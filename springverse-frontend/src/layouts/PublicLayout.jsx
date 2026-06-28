import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="public-layout">

      {/* Background wrapper (for gradient/full-screen UI) */}
      <div className="public-container">
        <Outlet />
      </div>

    </div>
  );
}