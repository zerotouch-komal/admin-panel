import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { userRole } = useContext(AuthContext);
  const storedTokenData = localStorage.getItem("tokenData");
  if (!storedTokenData || storedTokenData === "") {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
