import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function UserRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    if (decoded.role !== "user") {
      return <Navigate to="/" replace />;
    }

    return children;
  } catch {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }
}
