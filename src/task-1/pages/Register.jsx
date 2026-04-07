import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

// ── Icons ─────────────────────────────────────────────────────────────────────
const UserIcon = () => (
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
    <circle cx="12" cy="8" r="4" />
    <path d="M20 21a8 8 0 1 0-16 0" />
  </svg>
);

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

const CheckIcon = () => (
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
    <path d="m9 12 2 2 4-4" />
  </svg>
);

// ── Validation schema ─────────────────────────────────────────────────────────
const registerSchema = Yup.object({
  fullname: Yup.string()
    .min(2, "Full name must be at least 2 characters")
    .max(60, "Full name is too long")
    .required("Full name is required"),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords do not match")
    .required("Please confirm your password"),
});

// ── Component ─────────────────────────────────────────────────────────────────
export default function Register() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerSchema,

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setApiError("");
      setSuccess("");
      try {
        const res = await fetch("http://localhost:8000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // json-server-auth expects { email, password }; we also send name
          body: JSON.stringify({
            name: values.fullname,
            email: values.email,
            password: values.password,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setApiError(
            data?.message ||
              "Registration failed. Email may already be in use.",
          );
          return;
        }

        setSuccess("Account created! Redirecting to login…");
        resetForm();
        setTimeout(() => navigate("/login"), 1800);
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
          <h1 className="auth-heading">Create account</h1>
          <p className="auth-subheading">
            Join us — it takes less than a minute
          </p>
        </div>

        {/* Alerts */}
        {apiError && (
          <div className="alert alert-error">
            <AlertIcon />
            <span>{apiError}</span>
          </div>
        )}
        {success && (
          <div className="alert alert-success">
            <CheckIcon />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate>
          {/* Full Name */}
          <div
            className={`field ${formik.touched.fullname && formik.errors.fullname ? "has-error" : ""}`}
          >
            <label htmlFor="fullname">Full name</label>
            <div className="input-wrap">
              <span className="icon">
                <UserIcon />
              </span>
              <input
                id="fullname"
                type="text"
                placeholder="Jane Doe"
                autoComplete="name"
                {...formik.getFieldProps("fullname")}
              />
            </div>
            {formik.touched.fullname && formik.errors.fullname && (
              <p className="field-error">
                <AlertIcon />
                {formik.errors.fullname}
              </p>
            )}
          </div>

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
                placeholder="Min. 6 characters"
                autoComplete="new-password"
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

          {/* Confirm Password */}
          <div
            className={`field ${formik.touched.confirmPassword && formik.errors.confirmPassword ? "has-error" : ""}`}
          >
            <label htmlFor="confirmPassword">Confirm password</label>
            <div className="input-wrap">
              <span className="icon">
                <LockIcon />
              </span>
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                autoComplete="new-password"
                style={{ paddingRight: "42px" }}
                {...formik.getFieldProps("confirmPassword")}
              />
              <button
                type="button"
                className="pwd-toggle"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                <EyeIcon off={showConfirm} />
              </button>
            </div>
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="field-error">
                  <AlertIcon />
                  {formik.errors.confirmPassword}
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
                Creating account…
              </span>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <p className="auth-footer">
          Already have an account?{" "}
          <button className="link-btn" onClick={() => navigate("/login")}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
