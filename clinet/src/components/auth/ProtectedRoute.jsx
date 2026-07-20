import { Navigate } from "react-router-dom";

// Wrap any route that requires a logged-in user of a specific role.
// Usage: <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
export default function ProtectedRoute({ role, children }) {
  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;

  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  if (role && user.role !== role) {
    // Logged in, but wrong role for this route - send them to their own home
    const home = user.role === "admin" ? "/admin/dashboard" : "/employees/dashboard";
    return <Navigate to={home} replace />;
  }

  return children;
}
