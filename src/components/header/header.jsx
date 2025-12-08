import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";
import "../../styles/global.css";
import { FaSearch, FaBars } from "react-icons/fa";
import { MdClose } from "react-icons/md";

// الروابط
import { navLinks } from "../../constants/navLinks";

function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const location = useLocation();

  // دالة تحديد الـ Active
  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(path);
  };

  // إغلاق وفتح القائمة بالجوال
  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <header>
      <div className="container flex">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <img src="/public/headerlogo.png" alt="logo" className="img" />
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="links flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path) ? "active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search + Courses Button */}
        <div className="serch flex">
          <div className="search-icon-box">
            <Link to="/">
              <div className="search-icon">
                <FaSearch />
              </div>
            </Link>
          </div>

          <div className="try-free-box">
            <Link to="/courses" className="inner">
              الدورات
            </Link>
          </div>
        </div>
        <Link to={"/LongIn"}>

          <p>LongIn</p>
        </Link>

        {/* Mobile Menu Button */}
        <div className="mobile-menu" onClick={toggleMenu}>
          <FaBars className="fabars" />
        </div>

        {/* Mobile Side Menu */}
        <div className={`side-menu ${openMenu ? "show" : ""}`}>
          <div className="side-header">
            <div className="logo">
              <img src="/public/headerlogo.png" alt="logo" />
            </div>
            <div className="close-btn" onClick={toggleMenu}>
              <MdClose className="MdClose" />
            </div>
          </div>

<<<<<<< HEAD
          {/* mobile menu links */}
          <div className={`side-menu ${openMenu ? "show" : ""}`}>
            <div className="side-header">
              <div className="logo">
                <img src="/public/headerlogo.png" alt="logo" />
              </div>
              <div className="close-btn" onClick={toggleMenu}>
                <MdClose className="MdClose" />
              </div>
            </div>

            <div className="side-links">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`side-link ${isActive(link.path) ? "active" : ""}`}
                  onClick={toggleMenu}
                >
                  {link.label}
                </Link>
              ))}

              {/* Accordion Dropdown */}
              <div className="side-dropdown">
                <div className="dropdown-header" onClick={toggleDropdown}>
                  <span className={openDropdown ? "active-text" : ""}>
                    مسارات التعلم
                  </span>
                  <FaChevronDown
                    className={`drop-icon ${openDropdown ? "rotate" : ""}`}
                  />
                </div>

                <div className={`dropdown-menu ${openDropdown ? "show" : ""}`}>
                  <Link
                    to="/pages/Team"
                    className="dropdown-item"
                    onClick={toggleMenu}
                  >
                    الفريق
                  </Link>
                  <Link
                    to="/pages/FAQ"
                    className="dropdown-item"
                    onClick={toggleMenu}
                  >
                    الأسئلة الشائعة
                  </Link>
                  <Link
                    to="/pages/Blog"
                    className="dropdown-item"
                    onClick={toggleMenu}
                  >
                    مدونة
                  </Link>
                  <Link
                    to="/singlePost"
                    className="dropdown-item"
                    onClick={toggleMenu}
                  >
                    مقال واحد
                  </Link>
                </div>
              </div>

=======
          <div className="side-links">
            {navLinks.map((link) => (
>>>>>>> b5dbb5a7e9223f6b564a9bde3c7d417e4f485c14
              <Link
                key={link.path}
                to={link.path}
                className={`side-link ${isActive(link.path) ? "active" : ""}`}
                onClick={toggleMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
