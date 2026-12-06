import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../authservices/authService";
import { toast } from "react-toastify";
import {
  FiUser,
  FiMail,
  FiLock,
  FiCompass,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiKey,
} from "react-icons/fi";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const SECRET_INVITE_CODE = "BLOG2026";

  const initialValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    inviteCode: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .matches(
        /^[a-zA-Z0-9_]+$/,
        "Only letters, numbers, and underscores are allowed"
      )
      .required("Username is required"),

    email: Yup.string()
      .email("Enter a valid email address")
      .required("Email is required"),

    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Please confirm your password"),

    inviteCode: Yup.string()
      .oneOf([SECRET_INVITE_CODE], "Invalid Admin Invite Code")
      .required("Admin invite code is required"),
  });

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const { name, email, password } = values;
      const response = await register({ name, email, password });
      if (response.message == "success") {
        toast.success("Account created successfully!");
        resetForm();
        navigate("/login");
      } else {
        toast.error(`error: ${response.message}`);
      }
    } catch (error) {
      toast.error(`error: ${error}`);
      console.error("Registration failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#060913] text-slate-100 px-4 py-12 overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 -right-36 w-[460px] h-[460px] rounded-full bg-indigo-600/20 blur-[130px]" />
        <div className="absolute -bottom-36 -left-36 w-[460px] h-[460px] rounded-full bg-purple-600/20 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      {/* Subtle Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glass Register Card */}
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/10 bg-[#0d1326]/90 backdrop-blur-xl p-7 sm:p-10 shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-5 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
              <FiCompass className="text-white text-2xl" />
            </div>
            <span className="text-2xl font-extrabold bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
              BlogSphere
            </span>
          </Link>

          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Authorized author registration only
          </p>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              {/* Username */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  <FiUser className="text-indigo-400" />
                  Username
                </label>

                <Field
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Choose a username"
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />

                <ErrorMessage
                  name="name"
                  component="p"
                  className="mt-1.5 text-xs text-rose-400"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  <FiMail className="text-cyan-400" />
                  Email Address
                </label>

                <Field
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />

                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-1.5 text-xs text-rose-400"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  <FiLock className="text-purple-400" />
                  Password
                </label>

                <div className="relative">
                  <Field
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3 pr-11 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                <ErrorMessage
                  name="password"
                  component="p"
                  className="mt-1.5 text-xs text-rose-400"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  <FiLock className="text-indigo-400" />
                  Confirm Password
                </label>

                <Field
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />

                <ErrorMessage
                  name="confirmPassword"
                  component="p"
                  className="mt-1.5 text-xs text-rose-400"
                />
              </div>

              {/* Admin Invite Code */}
              <div>
                <label
                  htmlFor="inviteCode"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  <FiKey className="text-amber-400" />
                  Admin Invite Code
                </label>

                <Field
                  id="inviteCode"
                  name="inviteCode"
                  type="password"
                  placeholder="Enter secret invite code"
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                />

                <ErrorMessage
                  name="inviteCode"
                  component="p"
                  className="mt-1.5 text-xs text-rose-400"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 px-4 py-3.5 font-semibold text-white shadow-xl shadow-indigo-500/30 transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
                {!isSubmitting && <FiArrowRight />}
              </button>

              {/* Login Link */}
              <p className="pt-2 text-center text-sm text-slate-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-indigo-400 hover:text-cyan-300 transition"
                >
                  Sign In
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default Register;