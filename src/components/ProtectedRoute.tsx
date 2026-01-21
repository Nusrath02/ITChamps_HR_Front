import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserRole } from "../types";

type Props = {
  allowed: UserRole[];
  children: React.ReactNode;
};

const ProtectedRoute = ({ allowed, children }: Props) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="page-centered">Loading...</div>;
  }

  if (!user || !allowed.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
