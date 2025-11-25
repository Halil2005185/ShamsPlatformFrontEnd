
import "./Contact.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
     <section className="Text-Contact-us ">
      <div className="Text-of-contact">
        <h1>تواصل معنا</h1>
      <span>يسعدنا أن نسمع منك، أرسل لنا رسالة أو تواصل معنا عبر الوسائل التالية</span>
      </div>

    <div className="Cards-of-contact" style={{marginTop:"190px"}}>
    <div className="Card-radius">
    <div id="id" className="Card-info ">

    <FaEnvelope size={50}  style={{ color: "var(--color-text-light)" }} />
    <p>الايميل</p>
    <span>contact@contact.com</span>
    </div>


     <div id="id" className="Card-info ">
     <FaPhone size={50}  style={{ color: "var(--color-text-light)" }} />
    <p>اتصل بنا</p>
    <span>98 74 912 539 90+ </span>
    </div>


     <div id="id" className="Card-info ">
     <FaMapMarkerAlt size={50}  style={{ color: "var(--color-text-light)" }} />
    <p>موقعنا</p>
    <span>123 desing strell, Creativille ,CA</span>
    </div>

    </div>
    </div>
    </section>
  )
}