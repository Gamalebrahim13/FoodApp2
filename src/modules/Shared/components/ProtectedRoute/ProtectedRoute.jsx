import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../../../context/Authcontext";

export default function ProtectedRoute({ children, allowedRoles }) {

  const { loginData } = useContext(AuthContext);

  // no login 
  if (!loginData) {
    return <Navigate to="/login" />;
  }

  const role = loginData?.userGroup; 

  // no authorization 
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" />;
  }

  // authorized
  return children;
}