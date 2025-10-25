import React from "react";

import { useAuth } from "../Provider/AuthProvider";
import { Navigate, useLocation } from "react-router";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading)
    return (
      <div>
        <span className="loading loading-spinner text-success"></span>
      </div>
    );

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
};

export default ProtectedRoute;
