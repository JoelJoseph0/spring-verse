import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useUser();

  // ✅ Wait while loading user from storage
  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

  // ✅ If not logged in → redirect
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If logged in → allow access
  return children;
}