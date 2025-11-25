import "./Contact.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt , FaHeadset} from "react-icons/fa";
export default function Contact() {
  return (
     <section className="Text-Contact-us ">

      <div className="Text-of-contact">
        <h1>تواصل معنا</h1>
      <span>يسعدنا أن نسمع منك، أرسل لنا رسالة أو تواصل معنا عبر الوسائل التالية</span>
      </div>

    <div className="Cards-of-contact">
    <div id="id" className="Card-info ">

    <FaEnvelope size={50}  style={{ color: "var(--color-text-light)" }} className="icon-shadow " />
    <p>الايميل</p>
    <span>contact@contact.com</span>
    </div>


     <div id="id" className="Card-info ">
     <FaPhone size={50}  style={{ color: "var(--color-text-light)" }}  className="icon-shadow"/>
    <p>اتصل بنا</p>
    <span>98 74 912 539 90+ </span>
    </div>


     <div id="id" className="Card-info ">
     <FaMapMarkerAlt size={50}  style={{ color: "var(--color-text-light)" }}  className=" icon-shadow"/>
    <p>موقعنا</p>
    <span>123 desing strell, Creativille ,CA</span>
    </div>
    </div>

  <div className="Contact-layout">
  <form className="form-login">
    <div className="inputs">
      <input type="text" placeholder="الاسم" />
      <br></br>
      <br></br>
      <input type="text" placeholder="الايميل" />
      <br></br>
      <br></br>
      <input type="text" placeholder="الموضوع" />
      <br></br>
      <br></br>
      <textarea placeholder="الرسالة" rows="10"></textarea>
      <br></br>
      <br></br>
      <input type="submit" value="إرسال" className="submit" />
    </div>
  </form>

  <div className="Section-next-to-the-form ">
    <h1>تواصل معنا</h1>
    <span>تواصلك معنا هو خطوتك الأولى نحو تجربة أفضل , نحن بانتظار رسالتك . </span>

  
 <div className="Icon-container">
  <div className="icon-box">
    <div className="icon-circle">
      <FaMapMarkerAlt size={24} />
    </div>
    <div className="icon-text">
      <h4>مكتبنا</h4>
      <p>شارع رينون 1190، بالي</p>
    </div>
  </div>

  <div className="icon-box">
    <div className="icon-circle">
      <FaEnvelope size={28} />
    </div>
    <div className="icon-text">
      <h4>البريد الإلكتروني</h4>
      <p>madesign@support.com</p>
    </div>
  </div>

  <div className="icon-box">
    <div className="icon-circle">
      <FaPhone size={28} />
    </div>
    <div className="icon-text">
      <h4>الهاتف</h4>
      <p>(+62) 123-321-543</p>
    </div>
  </div>

  <div className="icon-box">
    <div className="icon-circle">
      <FaHeadset size={28} />
    </div>
    <div className="icon-text">
      <h4>الخط الساخن</h4>
      <p>1280-0821</p>
    </div>
  </div>
</div>
 </div>
  </div>
    </section>
  )
}