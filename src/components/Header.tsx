import React, { useState, useEffect, useRef } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import DownArrow from "./DownArrow.tsx";
import helpfulIcon from "../assets/helpful_icon.png";
import profileIcon from "../assets/profile_icon.png";
import SignupButton from "../auth0/signup";
import LogoutButton from "../auth0/logout";
import LoginButton from "../auth0/login";
import "./styles/Header.css";

interface HeaderProps {
  onProfileClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onProfileClick }) => {
  const { isAuthenticated, isLoading, user } = useAuth0();

const menuRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setMenuOpen(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header-container">
      <nav className="header-nav">
        <div className="logo-section">
          <img src={helpfulIcon} alt="Helpful Icon" className="helpful-icon" />
        </div>
        <div className="nav-links">
          <a href="#about">
            About
            <DownArrow />
          </a>
          <a href="#volunteer">Volunteer</a>
          <a href="#partners">Partners</a>
          <a href="#ourwork">Our Work</a>
          <a href="#events">Events</a>
          <a href="#blog">Blog</a>
        </div>

        <div className="nav-buttons">
          {/* {!isLoading && !isAuthenticated && (
            <>
              <LoginButton />
              <SignupButton />
            </>
          )}

          {!isLoading && isAuthenticated && (
            <>
              <LogoutButton />
            </>
          )} */}
          <div className="nav-buttons">
            <button className="login-button header-button">Shop Now</button>
            <button className="header-button bg-gray">Donate</button>
          </div>
          <div ref={menuRef} className="profile-menu-container" onClick={() => setMenuOpen(!menuOpen)} style={{ cursor: "pointer" }}>
          <div
            className="profile-menu-container"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={
                isAuthenticated && user?.picture ? user.picture : profileIcon
              }
              alt="Profile Icon"
              className="profile-icon"
            />
            <DownArrow />
            {menuOpen && (
              <div className="submenu">
                <a href="/profile">Profile</a>
                <a href="/dashboard">Dashboard</a>
                {!isAuthenticated && <LoginButton />}
                {isAuthenticated && <LogoutButton />}
              </div>
            )}
          </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
