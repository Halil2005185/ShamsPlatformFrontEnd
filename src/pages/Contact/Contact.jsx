import "./Contact.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt , FaHeadset} from "react-icons/fa";
import { useState } from "react";
import Subscribe from "../../components/Subscribe/Subscribe";
import photoOfContact from "../../assets/Images/photoOfContact.png";

export default function Contact() {
  let [formInput , setFormInput ]=useState({
    Name :"",
    Email:"",
    YourSubject:"",
    YourMessage:""
  })
  let handelFormsubmit =(event)=>{
    event.preventDefault();
    console.log(formInput)
  }
  return (
      //  القسم الرئيسي للصفحة (يحتوي كل محتوى صفحة Contact)
     <section className="Text-Contact-us ">
      <div className="Text-of-contact">
        <h1>تواصل معنا</h1>
      <span>يسعدنا أن نسمع منك، أرسل لنا رسالة أو تواصل معنا عبر الوسائل التالية</span>
      </div>
     {/* قسم كروت التواصل (ايميل - هاتف - موقع) */}
    <div className="Cards-of-contact">
    <div className="Card-info ">

    <FaEnvelope size={28}  style={{ color: "var(--color-text-light)" }} />
    <p>الايميل</p>
    <span>contact@contact.com</span>
    </div>


     <div className="Card-info ">
     <FaPhone size={28}  style={{ color: "var(--color-text-light)" }}/>
    <p>اتصل بنا</p>
    <span>98 74 912 539 90+ </span>
    </div>


     <div className="Card-info ">
     <FaMapMarkerAlt size={28}  style={{ color: "var(--color-text-light)" }}/>
    <p>موقعنا</p>
    <span>123 desing strell, Creativille ,CA</span>
    </div>
    </div>

      {/* سكشن يحتوي الفورم + القسم الجانبي (layout) */}
  <div className="Contact-layout">
  <form onSubmit={handelFormsubmit}
   className="form-login">
    <div className="inputs">
      <input value={formInput.Name} 
      onChange={(event)=>{
        setFormInput({...formInput,Name: event.target.value})
      }}
      type="text" placeholder="الاسم" />
      <br></br>
      <br></br>

      <input value={formInput.Email} 
      onChange={(event)=>{
        setFormInput({...formInput,Email: event.target.value})
      }}
      type="text" placeholder="الايميل" />
      <br></br>
      <br></br>

      <input value={formInput.YourSubject}
      onChange={(event)=>{
        setFormInput({...formInput, YourSubject: event.target.value})
      }}
      type="text" placeholder="الموضوع" />
      <br></br>
      <br></br>

      <textarea value={formInput.YourMessage}
      onChange={(event)=>{
        setFormInput({...formInput,YourMessage:event.target.value})
      }}
      placeholder="الرسالة" rows="10"></textarea>
      <br></br>
      <br></br>

      <input type="submit" value="إرسال" className="submit" />
    </div>
  </form>
    {/* القسم الجانبي بجانب الفورم (معلومات إضافية + أيقونات التواصل) */}
  <div className="Section-next-to-the-form ">
    <h1>تواصل معنا</h1>
    <span>تواصلك معنا هو خطوتك الأولى نحو تجربة أفضل , نحن بانتظار رسالتك . </span>

       {/*  أيقونات التواصل داخل القسم الجانبي */}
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
 </div>
  </div>
<img src={photoOfContact} alt="صورة التواصل" className="contact-image" />

    {/*  سكشن الاشتراك بالنشرة البريدية */}
  <Subscribe/>
    </section>

  )
}