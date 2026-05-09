import React, { useState, useEffect } from "react";
import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import sideimg from "../../../../assets/imges/sideimg.png";
import { useContext } from "react";
import { AuthContext } from "../../../../context/Authcontext";
import { FaCalendarDays } from "react-icons/fa6";
import { BiSolidDashboard } from "react-icons/bi";
import { TbLockOpen } from "react-icons/tb";
import ChangePasswordModal from "../../../Authentication/components/ChangePass/ChangePass";
import {
  FaHome,
  FaUsers,
  FaHeart,
  FaSignOutAlt,
} from "react-icons/fa";

export default function SideBar() {
  const { loginData } = useContext(AuthContext);
  const role = loginData?.userGroup;
  const [collapsed, setCollapsed] = useState(false);
  const [toggled, setToggled] = useState(false); // 👈 للموبايل
  const [isMobile, setIsMobile] = useState(false);
  const [showChangePass, setShowChangePass] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  // 👇 نحدد هل الشاشة موبايل ولا لأ
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* 📱 زرار المينيو في الموبايل */}
     {isMobile && (
  <button
    className="menu-btn"
    onClick={() => setToggled(!toggled)}
  >
    <FaBars />
  </button>
)}

              <Sidebar
            collapsed={!isMobile && collapsed}
            toggled={toggled}
            onBackdropClick={() => setToggled(false)}
            breakPoint="md"
            className="min-vh-100"
          >
        {/* الصورة */}
        <div className="sidebar-header text-center py-3">
          <img
            src={sideimg}
            alt="profile"
            className="sideimg"
            onClick={() => setCollapsed(!collapsed)}
            style={{ cursor: "pointer" }}
          />
        </div>

        <Menu>
          <MenuItem
            icon={<FaHome />}
            component={<Link to="/dashboard" />}
            className={isActive("/dashboard") ? "active" : ""}
          >
            Home
          </MenuItem>

          {role === "SuperAdmin" && (
          <MenuItem
            icon={<FaUsers />}
            component={<Link to="/dashboard/UsersList" />}
            className={isActive("/dashboard/UsersList") ? "active" : ""}
          >
            Users
          </MenuItem>
        )}

          <MenuItem
            icon={<BiSolidDashboard />}
            component={<Link to="/dashboard/RecepeList" />}
            className={isActive("/dashboard/RecepeList") ? "active" : ""}
          >
            Recipes
          </MenuItem>

        {role === "SuperAdmin" && (
        <MenuItem
          icon={<FaCalendarDays />}
          component={<Link to="/dashboard/CategoriesList" />}
          className={isActive("/dashboard/CategoriesList") ? "active" : ""}
        >
          Categories
        </MenuItem>
      )}

       {role === "SystemUser" && (
            <MenuItem
              icon={<FaHeart />}
              component={<Link to="/dashboard/favourites" />}
              className={isActive("/dashboard/favourites") ? "active" : ""}
            >
              Favourites
            </MenuItem>
          )}

          <MenuItem
              icon={<TbLockOpen />}
              onClick={() => setShowChangePass(true)}
            >
              Change Password
            </MenuItem>
        </Menu>

        <Menu>
          <MenuItem icon={<FaSignOutAlt />} onClick={logout}>
            Logout
          </MenuItem>
        </Menu>

          <ChangePasswordModal
            show={showChangePass}
            handleClose={() => setShowChangePass(false)}
          />
                </Sidebar>
    </>
  );
}