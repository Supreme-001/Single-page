import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "universal-cookie";

const AuthGuard = ({ redirectPath = "/login", children }) => {
  const cookies = new Cookies();
  const token = cookies.get("token");
  if (!token) {
    return <Navigate to={redirectPath} replace />;
  }
  return children || <Outlet />;
};

export default AuthGuard;
