import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/authContext";

export default function RequireAuth({ children }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  return children;
}

