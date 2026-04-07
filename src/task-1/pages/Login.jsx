import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ── Icons (inline SVG, no extra deps) ────────────────────────────────────────
const EmailIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LockIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = ({ off }) =>
  off ? (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  ) : (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

const AlertIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0, marginTop: 1 }}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

// ── Validation schema ─────────────────────────────────────────────────────────
const loginSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

// ── Component ─────────────────────────────────────────────────────────────────
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [showPwd, setShowPwd] = useState(false);
  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: loginSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      try {
        const res = await fetch("http://localhost:8000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: values.email,
            password: values.password,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          // json-server-auth returns 400 with a message field on bad credentials
          setApiError(
            data?.message || "Invalid email or password. Please try again.",
          );
          return;
        }

        // json-server-auth returns { accessToken, user }
        const token = data.accessToken || data.token || "dummy-token";
        login(token);
        navigate(from, { replace: true });
      } catch {
        setApiError("Cannot reach the server. Please check your connection.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Brand */}
        <div className="brand">
          <div className="brand-icon">⚡</div>
          <span className="brand-name">Vaultify</span>
        </div>

        {/* Headings */}
        <div className="auth-headings">
          <h1 className="auth-heading">Welcome back</h1>
          <p className="auth-subheading">Sign in to your account to continue</p>
        </div>

        {/* API-level error banner */}
        {apiError && (
          <div className="alert alert-error">
            <AlertIcon />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate>
          {/* Email */}
          <div
            className={`field ${formik.touched.email && formik.errors.email ? "has-error" : ""}`}
          >
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <span className="icon">
                <EmailIcon />
              </span>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                {...formik.getFieldProps("email")}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <p className="field-error">
                <AlertIcon />
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div
            className={`field ${formik.touched.password && formik.errors.password ? "has-error" : ""}`}
          >
            <label htmlFor="password">Password</label>
            <div className="input-wrap">
              <span className="icon">
                <LockIcon />
              </span>
              <input
                id="password"
                type={showPwd ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                style={{ paddingRight: "42px" }}
                {...formik.getFieldProps("password")}
              />
              <button
                type="button"
                className="pwd-toggle"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                <EyeIcon off={showPwd} />
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="field-error">
                <AlertIcon />
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? (
              <span className="btn-submitting">
                <span className="spinner" />
                Signing in…
              </span>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <p className="auth-footer">
          Don't have an account?{" "}
          <button className="link-btn" onClick={() => navigate("/register")}>
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}
