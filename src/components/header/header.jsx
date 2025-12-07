import React, { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";
import "../../styles/global.css";
import { FaSearch, FaChevronDown, FaBars } from "react-icons/fa";
import { navLinks } from "../../constants/Navlinks";
import { MdClose } from "react-icons/md";

function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const closeTimer = useRef(null);
  const location = useLocation();

  const handleMouseEnter = (menuName) => {
    clearTimeout(closeTimer.current);
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(path);
  };
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };
  // داخل الـ Header function
  const [openDropdown, setOpenDropdown] = useState(false);

  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown);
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

        {/* Links */}
        <div className="links">
          <ul className="flex">
            {/* روابط عادية */}

            {/* روابط عادية من الـ navLinks */}
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={isActive(link.path) ? "active" : ""}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {/* Dropdown */}
            <li
              className="drawan"
              onMouseEnter={() => handleMouseEnter("courses")}
              onMouseLeave={handleMouseLeave}
            >
              <Link className="dropdown-title">
                مسارات التعلم <FaChevronDown className="arrow-icon" />
              </Link>

              <div className={`menu ${activeMenu === "courses" ? "show" : ""}`}>
                <Link className="menu-list" to="/pages/Team">
                  الفريق
                </Link>
                <Link className="menu-list" to="/pages/FAQ">
                  الأسئلة الشائعة
                </Link>
                <Link className="menu-list" to="/pages/Blog">
                  مدونة
                </Link>
                <Link className="menu-list" to="/singlePost">
                  مقال واحد
                </Link>
                <Link className="menu-list" to="/Profil">
                  الملف الشخصي
                </Link>
              </div>
            </li>

            {/* صدقة جارية */}
            <li>
              <Link
                to="/sadaqah"
                className={isActive("/sadaqah") ? "active" : ""}
              >
                صدقة جارية
              </Link>
            </li>

            {/* تواصل معنا */}
            <li>
              <Link
                to="/contact"
                className={isActive("/contact") ? "active" : ""}
              >
                تواصل معنا
              </Link>
            </li>
          </ul>
        </div>

        {/* Search + Try Free */}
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

        {/* Mobile Menu */}
        <div>
          <div className="mobile-menu" onClick={toggleMenu}>
            <FaBars className="fabars" />
          </div>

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

              <Link
                to="/sadaqah"
                className={`side-link ${isActive("/sadaqah") ? "active" : ""}`}
                onClick={toggleMenu}
              >
                صدقة جارية
              </Link>

              <Link
                to="/contact"
                className={`side-link ${isActive("/contact") ? "active" : ""}`}
                onClick={toggleMenu}
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
