import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ForgetPassword() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const res = await fetch(
        "https://upskilling-egypt.com:3006/api/v1/Users/Reset/Request",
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
        throw new Error(result.message || "Request failed");
      }

      toast.success("Reset link sent to your email");

      setTimeout(() => {
        navigate("/ResetPass");
      }, 1500);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center ">
      <div
        className="w-100 bg-white rounded-4 shadow-sm"
        style={{ maxWidth: "550px" }}
      >
        {/* CONTENT */}
        <div className="p-4">
          {/* HEADER */}
          <h3 className="fw-semibold mb-2">
            Forgot Your Password?
          </h3>

          <p className="text-muted mb-4" style={{ fontSize: "14px" }}>
            No worries! Enter your email and we will send a reset link
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* EMAIL */}
            <div className="mb-3">
              <div
                className="position-relative rounded-3"
                style={{ background: "#f5f5f5" }}
              >
                <input
                  {...register("email", {
                    required: "Email is required",
                  })}
                  type="email"
                  className="form-control ps-5 border-0"
                  placeholder="Enter your email"
                  style={{
                    background: "transparent",
                    height: "45px",
                  }}
                />

                <i className="bi bi-envelope position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
              </div>

              <span className="text-danger small">
                {errors.email?.message}
              </span>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="fw-semibold w-100"
              style={{
                backgroundColor: "#4FA75A",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px",   // 👈 أصغر من الأول
                fontSize: "14px",
              }}
            >
              {loading ? "Loading..." : "submit"}
            </button>
          </form>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}