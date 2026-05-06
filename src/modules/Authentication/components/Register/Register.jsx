import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

 const onSubmit = async (data) => {
  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("userName", data.userName);
    formData.append("email", data.email);
    formData.append("country", data.country);
    formData.append("phoneNumber", data.phoneNumber);
    formData.append("password", data.password);
    formData.append("confirmPassword", data.confirmPassword);

    const response = await axios.post(
      "https://upskilling-egypt.com:3006/api/v1/Users/Register",
      formData
    );

    // ✅ هنا بناخد الماسدج من الباك مباشرة
    toast.success(response.data.message);

    setTimeout(() => {
      navigate("/VerifyAccount");
    }, 1500);

  } catch (error) {
    console.log(error.response?.data); // مهم للتست

    let errorMessage = "Something went wrong";

    // ✅ الحالة 1: message مباشرة
    if (error?.response?.data?.message) {
      errorMessage = error.response.data.message;
    }

    // ✅ الحالة 2: errors object (validation)
    else if (error?.response?.data?.errors) {
      const firstError = Object.values(error.response.data.errors)[0][0];
      errorMessage = firstError;
    }

    toast.error(errorMessage);

  } finally {
    setLoading(false);
  }
};

  return (
    <div className="w-100">
      <h4 className="mb-2">Register</h4>
      <p className="text-muted mb-4">
        Welcome Back! Please enter your details
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">

          {/* Username */}
          <div className="col-md-6 mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-person"></i>
              </span>
              <input
                type="text"
                className={`form-control ${errors.userName && "is-invalid"}`}
                placeholder="UserName"
                {...register("userName", {
                  required: "UserName is required",
                  pattern: {
                    value: /^[A-Za-z][A-Za-z0-9]{2,}$/,
                    message:
                      "Must start with letter, no _, min 3 chars",
                  },
                })}
              />
              <div className="invalid-feedback">
                {errors.userName?.message}
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="col-md-6 mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-envelope"></i>
              </span>
              <input
                type="email"
                className={`form-control ${errors.email && "is-invalid"}`}
                placeholder="Enter your E-mail"
                {...register("email", {
                  required: "Email is required",
                })}
              />
              <div className="invalid-feedback">
                {errors.email?.message}
              </div>
            </div>
          </div>

          {/* Country */}
          <div className="col-md-6 mb-3">
            <input
              type="text"
              className={`form-control ${errors.country && "is-invalid"}`}
              placeholder="Country"
              {...register("country", {
                required: "Country is required",
              })}
            />
            <div className="invalid-feedback">
              {errors.country?.message}
            </div>
          </div>

          {/* Phone */}
          <div className="col-md-6 mb-3">
            <input
              type="text"
              className={`form-control ${errors.phoneNumber && "is-invalid"}`}
              placeholder="Phone Number"
              {...register("phoneNumber", {
                required: "Phone is required",
              })}
            />
            <div className="invalid-feedback">
              {errors.phoneNumber?.message}
            </div>
          </div>

          {/* Password */}
          <div className="col-md-6 mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-lock"></i>
              </span>
              <input
                type="password"
                className={`form-control ${errors.password && "is-invalid"}`}
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Min 6 characters",
                  },
                })}
              />
              <div className="invalid-feedback">
                {errors.password?.message}
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="col-md-6 mb-3">
            <input
              type="password"
              className={`form-control ${errors.confirmPassword && "is-invalid"}`}
              placeholder="Confirm Password"
              {...register("confirmPassword", {
                required: "Confirm your password",
                validate: (value) =>
                  value === watch("password") ||
                  "Passwords do not match",
              })}
            />
            <div className="invalid-feedback">
              {errors.confirmPassword?.message}
            </div>
          </div>

        </div>

        <div className="text-end mb-3">
          <a href="/login" className="text-success">
            Login Now?
          </a>
        </div>

        <button disabled={loading} className="btn btn-success w-100">
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}