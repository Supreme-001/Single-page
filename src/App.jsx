import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import NavbarUp from "./components/NavbarUp";
import Headerr from "./components/Headerr";
import Main from "./components/Main";
import ContactNavbar from "./components/ContactNavbar";
import ContactFooter from "./components/ContactFooter";
import Price from "./pages/Price";
import PriceNavbar from "./components/PriceNavbar";
import Profile from "./pages/Profile";
import Effectt from "./pages/Effectt";
import MakeRequest from "./pages/MakeRequest";
import Formikk from "./pages/Formikk";
import Home from "./pages/Home";
import Login from "./pages/Login";
import UserManagement from "./pages/UserManagement";
import AuthGuard from "./auth/AuthGuard";

const ProtectedDashboard = () => {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();
  return user ? (
    <UserManagement />
  ) : (
    <Navigate to="/login" replace state={{ from: location.pathname }} />
  );
};

const App = () => {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NavbarUp />
              <Headerr />
              <Main />
            </>
          }
        />
        <Route path="/formikk" element={<Formikk />} />
        <Route path="/register" element={<Formikk />} />
        <Route path="/login" element={<Login />} />

        <Route element={<AuthGuard />}>
          <Route path="/effectt" element={<Effectt />} />

          <Route path="/home" element={<Home />} />

          <Route path="/makerequest" element={<MakeRequest />} />

          <Route path="/dashboard" element={<ProtectedDashboard />} />
          <Route
            path="/user-management"
            element={<Navigate to="/dashboard" replace />}
          />
          <Route
            path="/users"
            element={<Navigate to="/user-management" replace />}
          />

          <Route path="/profile/:username" element={<Profile />} />

          <Route
            path="/sp-contact"
            element={
              <>
                <ContactNavbar />
                <Contact />
                <ContactFooter />
              </>
            }
          />

          <Route
            path="/pricing"
            element={
              <>
                <PriceNavbar />
                <Price />
              </>
            }
          />

          <Route
            path="/contact"
            element={<Navigate to="/sp-contact" replace />}
          />
        </Route>

        {/* nested routes or children routes */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
