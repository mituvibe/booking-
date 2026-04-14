import React from "react";
import { NavLink, Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <div className="logo-icon">H</div>
        <span className="logo-text">HealthCare</span>
      </Link>

      <nav className="header-nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Trang chủ
        </NavLink>
        <NavLink
          to="/appointment"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Lịch hẹn
        </NavLink>
        <NavLink
          to="/specialties"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Chuyên khoa
        </NavLink>
      </nav>

      <div className="header-auth">
        <button className="signup-btn">Sign Up</button>
      </div>
    </header>
  );
}

export default Header;
