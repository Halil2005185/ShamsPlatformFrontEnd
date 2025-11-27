import "../../components/meethodeCreis/meethodecreis.jsx";
import "../../components/meethodeCreis/metehddresi.css";
import Illustration from "../../../public/Illustration.png";
import { FaCheck } from "react-icons/fa";

function StatCircle({ percent, title }) {
  const rotation = `conic-gradient(
   ${"#7c4dff"} 0%,
    ${"#00b4ff"} ${percent}%,
    rgba(255,255,255,0.08) ${percent}% 100%
  )`;

  return (
    <div className="statBoxx">
      <div className="circleWrapperr">
        <div className="circlee" style={{ background: rotation }}>
          <span>{percent}%</span>
        </div>
      </div>
      <h3>{title}</h3>
    </div>
  );
}

export default function MethodologySectionn() {
  return (
    <div className="methodologySection_text container">
      <div className="methodologySecti_container  flex">
        <div className="methodologySecti_contacht">
          <p className="core-titel">الميزات الأساسية</p>
          <h2 className="more_baout-titel">
            تعرف على المزيد حول <span>منهجيتنا</span>{" "}
          </h2>
          <p className="text_more">
            لوريم ايبسوم هو نموذج افتراضي يوضع في التصاميم لتعرض على العميل
            ليتصور طريقه وضع النصوص بالتصاميم سواء كانت تصاميم مطبوعه
          </p>

          <div className="featter_img flex">
            <ul className="featureLists">
              <li className="flex">
                <FaCheck color="#1DCFFC" size={20} />
                <p>منصة موثوقة</p>
              </li>
              <li className="flex">
                <FaCheck color="#1DCFFC" size={20} />
                <p>متعددة الأغراض </p>
              </li>
              <li className="flex">
                <FaCheck color="#1DCFFC" size={20} />
                <p>أمان مضمون</p>
              </li>
              <li className="flex">
                <FaCheck color="#1DCFFC" size={20} />
                <p>تفاعلات حقيقية</p>
              </li>
              <li className="flex">
                <FaCheck color="#1DCFFC" size={20} />
                <p>تجربة مستخدم</p>
              </li>
            </ul>
            <div className="featurimg">
              <img
                width="300px"
                src="/public/Woman-Pose-98BS3LD-e1658281232137.png"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="methodologyStatss">
          <StatCircle percent={85} title="تصمم شعارات" />

          <StatCircle percent={67} title="تطوير مواقع" />

          <StatCircle percent={20} title="تصميم ثلاث الابعاد" />

          <StatCircle percent={76} title="تصميم مواقع" />
        </div>
      </div>
    </div>
  );
}
