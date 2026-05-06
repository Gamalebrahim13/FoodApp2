import React from "react";
import logoimg from "../../../../assets/imges/images/logo.png";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="bgnotfound vh-100 d-flex flex-column justify-content-between p-4">

      {/* 🔝 اللوجو */}
      <div>
        <img src={logoimg} alt="Logo" style={{ width: "300px" }} />
      </div>

      {/* 🔻 المحتوى */}
      <div className="notfound-content">

        <h1 className="oops">Oops.</h1>

        <h3 className="notfound-title">
          Page <span>not found</span>
        </h3>

        <p className="notfound-desc">
          This Page doesn’t exist or was removed! <br />
          We suggest you back to home.
        </p>

        <button
          className="notfound-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back To Home
        </button>

      </div>

    </div>
  );
}