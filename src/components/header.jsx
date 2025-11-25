import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import "../components/header.css";
import "../styles/global.css";
import { FaSearch, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const closeTimer = useRef(null);

  const handleMouseEnter = (menuName) => {
    clearTimeout(closeTimer.current);
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  return (
    <header>
      <div className="container flex">
        <div className="logo">
          <Link to="/">
            <img src="./headerlogo.png" alt="logo" className="img" />
          </Link>
        </div>

        <div className="links">
          <ul className="flex">
            <li>
              <Link to="/">الرئيسية</Link>
            </li>
            <li>
              <Link to="/courses">الدورات</Link>
            </li>
            <li>
              <Link to="/about">نبذة عنه</Link>
            </li>
            <li
              className="drawan"
              onMouseEnter={() => handleMouseEnter("courses")}
              onMouseLeave={handleMouseLeave}
            >
              <Link className="dropdown-title">
                مسارات التعلم <FaChevronDown className="arrow-icon" />
              </Link>

              <div className={`menu ${activeMenu === "courses" ? "show" : ""}`}>
                <Link className="menu-list " to="/prcing">
                  الاسعار
                </Link>
                <Link className="menu-list" to="/team">
                  الفريق
                </Link>
                <Link className="menu-list" to="/faq">
                  الأسئلة الشائعة
                </Link>
                <Link className="menu-list" to="/blog">
                  مدونة
                </Link>
                <Link className="menu-list" to="/singlePost">
                  مقال واحد
                </Link>
              </div>
            </li>
            {/* 
            <li
              className="drawan"
              onMouseEnter={() => handleMouseEnter("pages")}
              onMouseLeave={handleMouseLeave}
            >
              <Link className="dropdown-title">
                الصفحات <FaChevronDown className="arrow-icon" />
              </Link>

              <div className={`menu ${activeMenu === "pages" ? "show" : ""}`}>
                <Link className="menu-list" to="/courses">
                  الدورات
                </Link>
                <Link className="menu-list" to="/courses">
                  معلومات عن الدوره
                </Link>
              </div>
            </li> */}

            <li>

              <Link to="/contact">تواصل معنا</Link>
            </li>
          </ul>
        </div>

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
        <div>
          <div className="mobile-menu">
            <FaBars />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
