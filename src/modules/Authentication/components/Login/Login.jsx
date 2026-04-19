import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
  } = useForm({ mode: "onChange" }); // 👈 مهم

  const onSubmit = async (data) => {
    setLoading(true);
    setApiError("");

    try {
      const res = await fetch(
        "https://upskilling-egypt.com:3006/api/v1/Users/Login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Login failed");
      }

      localStorage.setItem("token", result.token);

      navigate("/dashboard");

    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center">
      <div
        className="w-100 p-4 rounded-4 shadow-sm"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="fw-semibold mb-2">Log In</h2>
        <p className="text-muted mb-4">
          Welcome Back! Please enter your details
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          
          {/* Email */}
          <div className="mb-3">
            <div className="position-relative">
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email",
                  },
                })}
                type="email"
                className={`form-control ps-5 ${
                  errors.email ? "border-danger" : ""
                }`}
                placeholder="Enter your E-mail"
              />

              <i
                className={`bi bi-envelope position-absolute top-50 start-0 translate-middle-y ms-3 ${
                  errors.email ? "text-danger" : "text-muted"
                }`}
              ></i>
            </div>

            <div style={{ minHeight: "20px" }}>
              <span className="text-danger small">
                {errors.email?.message}
              </span>
            </div>
          </div>

          {/* Password */}
          <div className="mb-2">
            <div className="position-relative">
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Min 6 characters",
                  },
                })}
                type={showPassword ? "text" : "password"}
                className={`form-control ps-5 pe-5 ${
                  errors.password ? "border-danger" : ""
                }`}
                placeholder="Password"
              />

              <i
                className={`bi bi-lock position-absolute top-50 start-0 translate-middle-y ms-3 ${
                  errors.password ? "text-danger" : "text-muted"
                }`}
              ></i>

              <i
                className={`bi ${
                  showPassword ? "bi-eye-slash" : "bi-eye"
                } position-absolute top-50 end-0 translate-middle-y me-3`}
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>

            <div style={{ minHeight: "20px" }}>
              <span className="text-danger small">
                {errors.password?.message}
              </span>
            </div>
          </div>

          {/* LINKS */}
          <div className="  d-flex justify-content-between mb-3">
            <Link to="/register" className="text-decoration-none text-dark">
              Register Now?
            </Link>

            <Link to="/ForgetPass" className="text-success text-decoration-none">
              Forgot Password?
            </Link>
          </div>

          {/* API ERROR */}
          {apiError && (
            <div className="alert alert-danger py-2">
              {apiError}
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            className="btn btn-success w-100 py-2 fw-bold"
            disabled={loading || !isValid}
              style={{
                backgroundColor: "#4FA75A",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px",   // 👈 أصغر من الأول
                fontSize: "14px",
              }}
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}