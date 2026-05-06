import React from "react";
import { Link } from "react-router-dom";
import avatarimg from "../../../../assets/imges/images/avatar.png"
export default function NavBar({ LoginDtata }) {
  return (
    <nav className="navbar navbar-expand-lg text-white">
      <div className="container">

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
    ````   <img src={avatarimg} alt="avatar" />
            <li className="nav-item">
             
              <Link className="nav-link " to="/dashboard">
              
                {LoginDtata?.userName || "User"}
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}