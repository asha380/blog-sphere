import React from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function ProtectedRoute({ children }) {
  const token =
    localStorage.getItem("token") ||
    localStorage.getItem("accessToken") ||
    localStorage.getItem("user");

  if (!token) {
    toast.warning("Please login first to access this page!");
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;