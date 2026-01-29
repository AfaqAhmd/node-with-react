import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, authReady } = useAuth();

  // Wait until context is ready
  if (!authReady) return <div style={{ padding: 20 }}>Loading...</div>;

  // Only redirect after auth is ready
  if (!user) return <Navigate to="/signin" replace />;

  return children;
}
