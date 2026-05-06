import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function VerifyCode() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

 const onSubmit = async (data) => {
  try {
    setLoading(true);

    const response = await axios.put(
      "https://upskilling-egypt.com:3006/api/v1/Users/verify",
      {
        email: data.email,
        code: data.code,
      }
    );

    // ✅ نفس رسالة الباك بالظبط
    toast.success(response.data.message);

    setTimeout(() => {
      navigate("/login");
    }, 1500);

  } catch (error) {
    console.log(error.response?.data); // مهم جدًا للتست

    const errorMessage =
      error?.response?.data?.message || // 👈 دي أهم واحدة
      error?.response?.data?.error ||
      "Something went wrong";

    toast.error(errorMessage);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="w-100">
      <h4 className="mb-2">Verify Account</h4>
      <p className="text-muted mb-4">
       Please Enter Your Otp or Check Your Inbox
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* Email */}
        <div className="mb-3">
          <input
            type="email"
            className={`form-control ${errors.email && "is-invalid"}`}
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
            })}
          />
          <div className="invalid-feedback">
            {errors.email?.message}
          </div>
        </div>

        {/* Code */}
        <div className="mb-3">
          <input
            type="text"
            className={`form-control ${errors.code && "is-invalid"}`}
            placeholder="Otp"
            {...register("code", {
              required: "Code is required",
            })}
          />
          <div className="invalid-feedback">
            {errors.code?.message}
          </div>
        </div>

        <button disabled={loading} className="btn btn-success w-100">
          {loading ? "Verifying..." : "Verify"}
        </button>
      </form>
    </div>
  );
}