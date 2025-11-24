import React from "react";
import { Link } from "react-router-dom";
import "../components/header.css"; // CSS خاص بالهدر
import "../styles/global.css";
import { FaSearch } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";

function Header() {

  return (
    <header>
      <div className="container flex">
        <div className="logo">
          <Link to="/">
            <img src="./headerlogo.png" alt="logo" className="img" />
          </Link>
        </div>
        <div className="links ">
          <ul className="flex">
            <li>
              <Link to="/">الرئسيه</Link>
            </li>
            <li>
              <Link to="/about">نبذه عنه</Link>
            </li>
            <li className="drawan">

              <Link to="/couree">
                الدورات
                <FaChevronDown className="arrow-icon" />
              </Link>
              <div className="menu">
                <Link className="menu-list" to="/">
                  الرئسيه
                </Link>
                <Link className="menu-list" to="/">
                  الرئسيه
                </Link>
                <Link className="menu-list" to="/">
                  الرئسيه
                </Link>
                <Link className="menu-list" to="/">
                  الرئسيه
                </Link>
                <Link className="menu-list" to="/">
                  الرئسيه
                </Link>
              </div>
            </li>
            {/* Edited by Halil */}
            <div className="page" style={{ background: "red" }}>
              <li className="drawan">
                <p>
                  الصفحات
                </p>
                <FaChevronDown className="arrow-icon" />
              </li>
              <div className="page-links">
                <Link to={"/page/Team"}> <p> Team </p></Link>
                <Link to={"/page/Blog"}> <p> Blog </p></Link>
              </div>
            </div>
            {/* Edited by Halil */}
            <li>
              <Link to="/Contacy">تواصل معنا</Link>
            </li>
          </ul>
        </div>
        <div className="serch flex">
          <div className="serch-icon">
            <li>
              <Link to="/">
                <div className="search-icon">
                  <FaSearch />
                </div>
              </Link>
            </li>
          </div>
          <div className="try-free-box">
            <Link to="/Contacy" className="inner">
              {" "}
              النسخه التجريبه
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
export default Header;
