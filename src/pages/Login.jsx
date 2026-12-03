import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as yup from "yup";
import axios from "axios";
import { startSession } from "../rudex/authSlice";
import Cookies from "universal-cookie";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: yup.object({
      email: yup.string().email("Enter a valid email").required("Email is required"),
      password: yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      setFormError("");

      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/login`,
          { email: values.email, password: values.password }
        );

        const token = response.data?.data?.token;
        if (typeof token !== "string" || !token) {
          throw new Error("The login response did not include an authentication token.");
        }

        const tokenInfo = jwtDecode(token);
        const cookies = new Cookies();
        const cookieOptions = Number.isFinite(tokenInfo.exp)
          ? { expires: new Date(tokenInfo.exp * 1000) }
          : {};
        cookies.set("token", token, cookieOptions);

        const responseUser =
          response.data?.data?.user || response.data?.user || {};
        dispatch(startSession(responseUser, { email: values.email }));

        const destination = location.state?.from;
        navigate(
          typeof destination === "string" && destination.startsWith("/")
            ? destination
            : "/dashboard",
          { replace: true },
        );
      } catch (error) {
        setFormError(
          error.response?.data?.message ||
            error.response?.data?.error ||
            error.response?.data?.msg ||
            (typeof error.response?.data === "string" ? error.response.data : "") ||
            error.message ||
            "Could not sign in. Please check your details and try again.",
        );
      }
    },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <main className="auth-page">
      <Link to="/dashboard" className="auth-brand">
        <span className="brand-mark">U</span> userdesk
      </Link>
      <section className="auth-card">
        <div className="auth-eyebrow">WELCOME BACK</div>
        <h1>Sign in to your account</h1>
        <p className="auth-intro">Pick up right where your team left off.</p>
        <form onSubmit={formik.handleSubmit} noValidate>
          {formError && (
            <div className="auth-error" role="alert">{formError}</div>
          )}
          {[
            { name: "email", label: "Work email", type: "email", autocomplete: "email" },
            { name: "password", label: "Password", type: "password", autocomplete: "current-password" },
          ].map(({ name, label, type, autocomplete }) => (
            <label className="auth-field" htmlFor={name} key={name}>
              <span>{label}</span>
              <input
                id={name}
                name={name}
                type={type}
                autoComplete={autocomplete}
                placeholder={label}
                value={formik.values[name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={formik.touched[name] && Boolean(formik.errors[name])}
              />
              {formik.touched[name] && formik.errors[name] && (
                <small>{formik.errors[name]}</small>
              )}
            </label>
          ))}
          <div className="auth-options">
            <label><input type="checkbox" /> Remember me</label>
            <a href="mailto:support@userdesk.example">Forgot password?</a>
          </div>
          <button
            className="auth-submit"
            type="submit"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Signing in…" : "Sign in"}{" "}
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          New to Userdesk? <Link to="/formikk">Create an account</Link>
        </p>
      </section>
      <div className="auth-footer">
        © 2026 Userdesk <span>•</span> People, thoughtfully managed.
      </div>
    </main>
  );
};

export default Login;