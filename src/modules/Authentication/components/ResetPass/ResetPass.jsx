import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const {
    register,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setApiError("");

    try {
      const res = await fetch(
        "https://upskilling-egypt.com:3006/api/v1/Users/Reset",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message || "Reset failed ❌");
        throw new Error(result.message || "Reset failed");
      }

      toast.success("Password reset successfully 🎉");

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setApiError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // reusable input style wrapper
  const inputBox =
    "position-relative bg-white border rounded-3 d-flex align-items-center";

  return (
    <div className="container d-flex justify-content-center align-items-center">
      <div className="w-100 p-4 rounded-4 shadow-sm" style={{ maxWidth: "520px" }}>
        
        <h3 className="fw-semibold mb-1">Reset Password</h3>
        <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
          Enter OTP and new password
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-2">

          {/* EMAIL */}
          <div>
            <div className={inputBox}>
              <i className="bi bi-envelope ms-3 text-muted"></i>

              <input
                {...register("email", { required: "Email is required" })}
                type="email"
                className="form-control border-0 shadow-none"
                placeholder="Email"
                style={{ height: "42px" }}
              />
            </div>
            <span className="text-danger small">
              {errors.email?.message}
            </span>
          </div>

          {/* OTP */}
          <div>
            <div className={inputBox}>
              <i className="bi bi-lock ms-3 text-muted"></i>

              <input
                {...register("seed", { required: "OTP is required" })}
                type="text"
                className="form-control border-0 shadow-none"
                placeholder="OTP"
                style={{ height: "42px" }}
              />
            </div>
            <span className="text-danger small">
              {errors.seed?.message}
            </span>
          </div>

          {/* PASSWORD */}
          <div>
            <div className={inputBox}>
              <i className="bi bi-lock ms-3 text-muted"></i>

              <input
                {...register("password", { required: "Password is required" })}
                type={showPassword ? "text" : "password"}
                className="form-control border-0 shadow-none"
                placeholder="New Password"
                style={{ height: "42px" }}
              />

              <i
                className={`bi ${
                  showPassword ? "bi-eye-slash" : "bi-eye"
                } me-3 text-muted`}
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>
            <span className="text-danger small">
              {errors.password?.message}
            </span>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <div className={inputBox}>
              <i className="bi bi-lock ms-3 text-muted"></i>

              <input
                {...register("confirmPassword", {
                  validate: (v) =>
                    v === watch("password") || "Passwords do not match",
                })}
                type={showConfirm ? "text" : "password"}
                className="form-control border-0 shadow-none"
                placeholder="Confirm Password"
                style={{ height: "42px" }}
              />

              <i
                className={`bi ${
                  showConfirm ? "bi-eye-slash" : "bi-eye"
                } me-3 text-muted`}
                style={{ cursor: "pointer" }}
                onClick={() => setShowConfirm(!showConfirm)}
              ></i>
            </div>
            <span className="text-danger small">
              {errors.confirmPassword?.message}
            </span>
          </div>

          {/* ERROR */}
          {apiError && (
            <div className="alert alert-danger py-1 small mb-0">
              {apiError}
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="fw-semibold w-100 mt-2"
            style={{
              backgroundColor: "#4FA75A",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              height: "40px",
              fontSize: "14px",
            }}
          >
            {loading ? "Loading..." : "Reset Password"}
          </button>
        </form>

        <ToastContainer position="top-right" autoClose={2000} />
      </div>
    </div>
  );
}