import { Link } from "react-router-dom";
import "../components/footer.css";
import "../styles/global.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer_tob flex">
          <div className="footer_logo">
            <Link to="/">
              <img src="./headerlogo.png" alt="footer_img" className="img" />
            </Link>
          </div>
          <div className="footer_links ">
            <ul>
              <li>
                <Link className="Flinks" to="/">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link className="Flinks" to="/">
                  حول
                </Link>
              </li>
              <li>
                <Link className="Flinks" to="/">
                  الخدمات
                </Link>
              </li>
              <li>
                <Link className="Flinks" to="/">
                  الأخبار
                </Link>
              </li>
              <li>
                <Link className="Flinks" to="/">
                  للتواصل
                </Link>
              </li>
            </ul>
          </div>
          <div className="social_media">
            <a href="https://facebook.com" target="_blank">
              <FaFacebookF />
            </a>
            <a href="https://facebook.com" target="_blank">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank">
              <FaYoutube />
            </a>
            <a href="https://facebook.com" target="_blank">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
        <div className="footer_bottom flex">
          <div className="privacy">
            <ul>
              <li>
                <Link className="Flinks" to="/">
                  الخصوصية والسياسة
                </Link>
              </li>
              <li>
                <Link className="Flinks" to="/">
                  الشروط والأحكام
                </Link>
              </li>
            </ul>
          </div>
          <div className="Privacy_protection">
            جميع الحقوق محفوظة لشركة brogrammers4u © 2025{" "}
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
