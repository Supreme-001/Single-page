import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as yup from "yup";
import { registerUser } from "../rudex/authSlice";
import axios from "axios";
import Cookies from "universal-cookie";
import { jwtDecode } from "jwt-decode";

const Formikk = () => {
  const cookies =new Cookies();
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const formik = useFormik({
    initialValues: { firstName: "", lastName: "", email: "", password: "" },

    validationSchema: yup.object({
      firstName: yup
        .string()
        .min(2, "Use at least 2 characters")
        .required("First name is required"),
      lastName: yup
        .string()
        .min(2, "Use at least 2 characters")
        .required("Last name is required"),
      email: yup
        .string()
        .email("Enter a valid email")
        .required("Email is required"),
      password: yup
        .string()
        .min(6, "Use at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      setFormError("");
      if (!photo) {
        setFormError("Please choose a profile picture before creating your account.");
        return;
      }
      const body = {
        firstname: values.firstName,
        lastname: values.lastName,
        email: values.email,
        password: values.password,
      };
      body.photo = photo;
      try {
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/register`, body);
        const photoUrl = response.data?.user?.photo || response.data?.user?.photoUrl ||
          response.data?.user?.image || response.data?.photo || response.data?.photoUrl ||
          response.data?.image?.secure_url || "";
        const result = dispatch(registerUser({ ...values, photoUrl }));
        if (result.error) {
          setFormError(result.error);
          return;
          
        }
        const token =response.data.data.token 
        const tokenInfo = await jwtDecode(token);
        cookies.set("token", token,{expires:new Date(tokenInfo.exp * 1000)}); 
        navigate("/dashboard", { replace: true });
      } catch (error) {
        setFormError(
          error.response?.data?.message ||
            error.response?.data?.error ||
            error.response?.data?.msg ||
            (typeof error.response?.data === "string" ? error.response.data : "") ||
            "Could not create your account. Please check your details and try again.",
        );
      }
    },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  const field = (name, label, type = "text", autoComplete) => (
    <label className="auth-field" htmlFor={name} key={name}>
      <span>{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={label}
        aria-invalid={formik.touched[name] && Boolean(formik.errors[name])}
      />
      {formik.touched[name] && formik.errors[name] && (
        <small>{formik.errors[name]}</small>
      )}
    </label>
  );

  return (
    <main className="auth-page">
      <Link to="/dashboard" className="auth-brand">
        <span className="brand-mark">U</span> userdesk
      </Link>
      <section className="auth-card">
        <div className="auth-eyebrow">GET STARTED</div>
        <h1>Create your account</h1>
        <p className="auth-intro">
          A calmer way to keep your people and work in sync.
        </p>
        <form onSubmit={formik.handleSubmit} noValidate>
          {formError && (
            <div className="auth-error" role="alert">
              {formError}
            </div>
          )}
          <div className="auth-name-grid">
            {field("firstName", "First name", "text", "given-name")}
            {field("lastName", "Last name", "text", "family-name")}
          </div>
          <label className="auth-field" htmlFor="photo">
            <span>Profile picture</span>
            <input
              id="photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                setPhotoError("");
                if (!file) {
                  setPhoto("");
                  return;
                }
                if (!file.type.startsWith("image/")) {
                  setPhotoError("Choose an image file.");
                  event.currentTarget.value = "";
                  setPhoto("");
                  return;
                }
                const reader = new FileReader();
                reader.onload = () => setPhoto(typeof reader.result === "string" ? reader.result : "");
                reader.onerror = () => setPhotoError("Could not read this image. Please choose another.");
                reader.readAsDataURL(file);
              }}
            />
            {photoError && <small>{photoError}</small>}
            {photo && <img className="auth-photo-preview" src={photo} alt="Profile preview" />}
          </label>
          {field("email", "Work email", "email", "email")}
          {field("password", "Password", "password", "new-password")}
          <button className="auth-submit" type="submit">
            Create account <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
        <p className="auth-terms">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </section>
      <div className="auth-footer">
        © 2026 Userdesk <span>•</span> People, thoughtfully managed.
      </div>
    </main>
  );
};

export default Formikk;
