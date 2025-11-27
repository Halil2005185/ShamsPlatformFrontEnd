import "./MethodologySection.css";
import Illustration from "../../../public/Illustration.png"
import { FaCheck } from "react-icons/fa";
export default function MethodologySection() {
  return (
    <section className="methodologySection">
      <div className="methodologyContainer container flex">

        {/* LEFT SIDE CONTENT */}
        <div className="methodologyContent">
          <p className="smallTitle">الميزات الأساسية</p>
          <h2 className="sectionMainTitle">تعرف على المزيد حول منهجيتنا</h2>
          <p className="sectionDescription">لوريم ايبسوم هو نموذج افتراضي يوضع في التصاميم لتعرض على العميل ليتصور طريقه وضع النصوص بالتصاميم سواء كانت تصاميم مطبوعه</p>

          <ul className="featureList flex">
            <li className="flex">
              <FaCheck color="sykblue" size={20} />
              <p>   منصة موثوقة</p>
            </li>
            <li className="flex">
              <FaCheck color="skyblue" size={20} />
             <p> متعددة الأغراض</p>
              </li>
            <li className="flex">
              <FaCheck color="skyblue" size={20} />
             <p> أمان مضمون</p>
              </li>
            <li className="flex">
              <FaCheck color="skyblue" size={20} />
              <p> تفاعلات حقيقية</p>
             </li>
            <li className="flex">
              <FaCheck color="skyblue" size={20} />
              <p> تجربة مستخدم</p>
              </li>
          </ul>

          <img
            className="methodologyIllustration"
            src={Illustration}
            alt="Illustration"
          />
        </div>

        <div className="methodologyStats flex">
          <div className="statCircle flex">
            <div className="circle" id="circulOne">
              <span>62%</span>
            </div>
            <p className="statLabel">تصميم التطبيق</p>
          </div>

          <div className="statCircle flex">
            <div className="circle" id="circulTwo">
              <span>85%</span>
            </div>
            <p className="statLabel">تصميم العلامة التجارية</p>
          </div>

          <div className="statCircle flex">
            <div className="circle" id="circulThree">
              <span>76%</span>
            </div>
            <p className="statLabel">تصميم الويب</p>
          </div>

          <div className="statCircle flex">
            <div className="circle" id="circulFour">
              <span>96%</span>
            </div>
            <p className="statLabel">رسم توضيحي ثلاثي الأبعاد</p>
          </div>
        </div>
      </div>
    </section>
  );
}
