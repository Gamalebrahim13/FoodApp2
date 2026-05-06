import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Modal, Button } from "react-bootstrap";
import AuthLogo from "../../../../assets/imges/AuthLogo.png";
import "bootstrap-icons/font/bootstrap-icons.css";
import { changePassword } from "../../../../api/module/auth";
import { toast } from "react-toastify";

export default function ChangePasswordModal({ show, handleClose }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const newPassword = watch("newPassword");

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      await changePassword({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
        confirmNewPassword: data.confirmNewPassword,
      });

      toast.success("Password changed successfully 🔥");

      reset();
      handleClose();
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "Something went wrong ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="md">
      <Modal.Body className="p-4">

        {/* 🔥 Logo */}
        <div className="text-center mb-3">
          <img
            src={AuthLogo}
            alt="Auth Logo"
            style={{ width: "300px", height: "100px" }}
          />
        </div>

        <h4 className="text-center fw-bold mb-2">Change Password</h4>
        <p className="text-center text-muted mb-4">
          Enter your details below
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Old Password */}
          <div className="mb-3">
            <div className="position-relative">
              <span className="position-absolute top-50 translate-middle-y ms-3 text-muted">
                <i className="bi bi-lock"></i>
              </span>

              <input
                type={showOld ? "text" : "password"}
                className={`form-control ps-5 pe-5 shadow-none ${
                  errors.oldPassword ? "is-invalid" : ""
                }`}
                placeholder="Old Password"
                {...register("oldPassword", {
                  required: "Old password is required",
                })}
              />

              <span
                onClick={() => setShowOld(!showOld)}
                className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted"
                style={{ cursor: "pointer" }}
              >
                <i className={`bi ${showOld ? "bi-eye-slash" : "bi-eye"}`}></i>
              </span>
            </div>

            {errors.oldPassword && (
              <small className="text-danger">
                {errors.oldPassword.message}
              </small>
            )}
          </div>

          {/* New Password */}
          <div className="mb-3">
            <div className="position-relative">
              <span className="position-absolute top-50 translate-middle-y ms-3 text-muted">
                <i className="bi bi-lock"></i>
              </span>

              <input
                type={showNew ? "text" : "password"}
                className={`form-control ps-5 pe-5 shadow-none ${
                  errors.newPassword ? "is-invalid" : ""
                }`}
                placeholder="New Password"
                {...register("newPassword", {
                  required: "New password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
              />

              <span
                onClick={() => setShowNew(!showNew)}
                className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted"
                style={{ cursor: "pointer" }}
              >
                <i className={`bi ${showNew ? "bi-eye-slash" : "bi-eye"}`}></i>
              </span>
            </div>

            {errors.newPassword && (
              <small className="text-danger">
                {errors.newPassword.message}
              </small>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <div className="position-relative">
              <span className="position-absolute top-50 translate-middle-y ms-3 text-muted">
                <i className="bi bi-lock"></i>
              </span>

              <input
                type={showConfirm ? "text" : "password"}
                className={`form-control ps-5 pe-5 shadow-none ${
                  errors.confirmNewPassword ? "is-invalid" : ""
                }`}
                placeholder="Confirm New Password"
                {...register("confirmNewPassword", {
                  required: "Please confirm password",
                  validate: (value) =>
                    value === newPassword || "Passwords do not match",
                })}
              />

              <span
                onClick={() => setShowConfirm(!showConfirm)}
                className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted"
                style={{ cursor: "pointer" }}
              >
                <i className={`bi ${showConfirm ? "bi-eye-slash" : "bi-eye"}`}></i>
              </span>
            </div>

            {errors.confirmNewPassword && (
              <small className="text-danger">
                {errors.confirmNewPassword.message}
              </small>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="success"
            className="w-100 py-2"
            disabled={loading}
          >
            {loading ? "Loading..." : "Change Password"}
          </Button>
        </form>
      </Modal.Body>
    </Modal>
  );
}