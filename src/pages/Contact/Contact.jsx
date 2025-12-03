import "./Contact.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeadset } from "react-icons/fa";
import { useState, useEffect } from "react"; // أضفنا useEffect
import Subscribe from "../../components/Subscribe/Subscribe";

export default function Contact() {
  let [formInput, setFormInput] = useState({
    Name: "",
    Email: "",
    YourSubject: "",
<<<<<<< HEAD
    YourMessage: ""
=======
    YourMessage: "",
>>>>>>> 11fed0e
  });

  let handelFormsubmit = (event) => {
    event.preventDefault();
    console.log(formInput);
  };

<<<<<<< HEAD
  // ScrollToTop
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
=======
  //ScrollToTop

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
>>>>>>> 11fed0e
    });
  }, []);

  return (
    <section className="Text-Contact-us">
      <div className="Text-of-contact">
        <h1>تواصل معنا</h1>
        <span>
          يسعدنا أن نسمع منك، أرسل لنا رسالة أو تواصل معنا عبر الوسائل التالية
        </span>
      </div>

      <div className="Cards-of-contact">
        <div className="Card-info">
          <FaEnvelope size={28} style={{ color: "var(--color-text-light)" }} />
          <p>الايميل</p>
          <span>contact@contact.com</span>
        </div>

        <div className="Card-info">
          <FaPhone size={28} style={{ color: "var(--color-text-light)" }} />
          <p>اتصل بنا</p>
          <span>98 74 912 539 90+</span>
        </div>

        <div className="Card-info">
          <FaMapMarkerAlt
            size={28}
            style={{ color: "var(--color-text-light)" }}
          />
          <p>موقعنا</p>
          <span>123 desing strell,</span>
        </div>
      </div>

      <div className="Contact-layout">
        <form onSubmit={handelFormsubmit} className="form-login">
          <div className="inputs">
            <input
              value={formInput.Name}
              onChange={(e) =>
                setFormInput({ ...formInput, Name: e.target.value })
              }
              type="text"
              placeholder="الاسم"
            />

            <input
              value={formInput.Email}
              onChange={(e) =>
                setFormInput({ ...formInput, Email: e.target.value })
              }
              type="text"
              placeholder="الايميل"
            />

            <input
              value={formInput.YourSubject}
              onChange={(e) =>
                setFormInput({ ...formInput, YourSubject: e.target.value })
              }
              type="text"
              placeholder="الموضوع"
            />

            <textarea
              value={formInput.YourMessage}
              onChange={(e) =>
                setFormInput({ ...formInput, YourMessage: e.target.value })
              }
              placeholder="الرسالة"
              rows="10"
            ></textarea>

            <input type="submit" value="إرسال" className="submit" />
          </div>

          <div className="Icon-container-merged">
            <h1>تواصل معنا</h1>
            <span>
              تواصلك معنا هو خطوتك الأولى نحو تجربة أفضل، نحن بانتظار رسالتك.
            </span>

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
                <FaEnvelope size={24} />
              </div>
              <div className="icon-text">
                <h4>البريد الإلكتروني</h4>
                <p>madesign@support.com</p>
              </div>
            </div>

            <div className="icon-box">
              <div className="icon-circle">
                <FaPhone size={24} />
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

          <div className="Contact-us-img">
            <img src="/photoOfContact.png" alt="صورة التواصل" />
          </div>
        </form>
      </div>
      <Subscribe />
    </section>
  );
}
