import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";
import "../../styles/global.css";
import { FaSearch, FaBars } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";
import headerlogo from "../../../public/headerlogo.png";
// الروابط

import { useCurrency } from "../../context/CurrencyContext";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { isAuthenticated, user } = useAuth();
  const [openMenu, setOpenMenu] = useState(false);
  const location = useLocation();

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const navLinks = [
    { label: "الصفحة الرئيسية", path: "/" },
    { label: "الدورات", path: "/courses" },
    { label: "مدونة", path: "/Blog" },
    { label: "صدقة جارية", path: "/sadaqah" },
    { label: "تواصل معنا", path: "/contact" },
  ];

  const currencies = [
    { code: "USD", label: "دولار أمريكي", symbol: "$" },
    { code: "EUR", label: "يورو", symbol: "€" },
    { code: "TRY", label: "ليرة تركية", symbol: "₺" },
    { code: "SYP", label: "ليرة سورية", symbol: "£" }, // often represented with £ or LS
  ];

  const [isOpen, setIsOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();

  // const toggleDropdown = () => setIsOpen(!isOpen);
  const toggleDropdown = () => {
    console.log("toggle");
    setIsOpen((prev) => !prev);
  };
  const handleSelect = (code) => {
    setCurrency(code); // ✅ update global state
    setIsOpen(false);
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // إغلاق القائمة عند تكبير الشاشة (أكبر من 768px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpenMenu(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header>
      <div className="container flex">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <img src={headerlogo} alt="logo" className="headerImg" />
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="links flex">
          {navLinks?.map((link) => (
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

          <div className="currency flex">
            <div className="inner flex">
              <div className="costum-select ">
                <div className="selected flex" onClick={toggleDropdown}>
                  <div className="flex">
                    <span>
                      {currencies.find((c) => c.code === currency)?.symbol}
                    </span>
                    {currencies.find((c) => c.code === currency)?.label}
                  </div>
                  <span className="arrow">
                    {isOpen ? <FaAngleUp /> : <FaAngleDown />}
                  </span>
                </div>

                {isOpen && (
                  <ul className="options">
                    {currencies.map((currency, index) => (
                      <li
                        key={index}
                        onClick={() => handleSelect(currency.code)}
                      >
                        <span>{currency.symbol}</span> {currency.label}
                        <hr />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {isAuthenticated ? (
            <div className="profile-image-box">
              <Link to={"/profile"} className="profile-image-link">
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="profile-image"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                ) : null}
                <div
                  className="profile-initials"
                  style={{ display: user?.profileImage ? "none" : "flex" }}
                >
                  {user?.username?.charAt(0).toUpperCase() || "U"}
                </div>
              </Link>
            </div>
          ) : (
            <div className="LongIn-box">
              <Link to={"/LongIn"} className="inner">
                تسجيل الدخول
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="mobile-menu" onClick={toggleMenu} ref={buttonRef}>
          <FaBars className="fabars" />
        </div>

        {/* Mobile Side Menu */}
        <div className={`side-menu ${openMenu ? "show" : ""}`} ref={menuRef}>
          <div className="side-header">
            <div className="logo">
              <img src="/headerlogo.png" alt="logo" />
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

            {isAuthenticated ? (
              <div className="profile-image-box mobile">
                <Link
                  to={"/profile"}
                  className="profile-image-link"
                  onClick={toggleMenu}
                >
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="Profile"
                      className="profile-image"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div
                    className="profile-initials"
                    style={{ display: user?.profileImage ? "none" : "flex" }}
                  >
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                </Link>
              </div>
            ) : (
              <div className="LongIn-box">
                <Link to={"/LongIn"} className="inner">
                  تسجيل الدخول
                </Link>
              </div>
            )}

            <div className="currency flex">
              <div className="inner flex">
                <div className="costum-select flex">
                  <div className="selected flex" onClick={toggleDropdown}>
                    <div className="flex">
                      <span>
                        {currencies.find((c) => c.code === currency)?.symbol}
                      </span>
                      {currencies.find((c) => c.code === currency)?.label}
                    </div>
                    <span className="arrow">
                      {isOpen ? <FaAngleUp /> : <FaAngleDown />}
                    </span>
                  </div>

                  {isOpen && (
                    <ul className="options">
                      {currencies.map((currency, index) => (
                        <li
                          key={index}
                          onClick={() => handleSelect(currency.code)}
                        >
                          <span>{currency.symbol}</span> {currency.label}
                          <hr />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
