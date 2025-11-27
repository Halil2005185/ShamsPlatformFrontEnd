import { Link } from "react-router-dom";
import "..//../components/header/header.jsx";
import "../Home/home.css";
import "..//../styles/global.css";
import { FaPlay } from "react-icons/fa";
import CourseCard from "..//../components/courescared/Course3d.jsx";
import PartnerCompanies from "../../components/MethodologySection/PartnerCompanies/PartnerCompanies";
import MethodologyS from "../../components/meethodeCreis/meethodecreis.jsx";
function Home() {
  return (
    <div className="g-home">
      <main className="container flex">
        <div className="main_img">
          <img src="../../../public/Working-at-Office.png" alt="" />
        </div>
        <div className="main_text">
          <p>اصنع تصميمًا مثاليًا</p>
          <h3>
            دعونا نتعلم <span> التصميم 3D </span> بسرعة وبطريقة إبداعية
          </h3>
          <p>
            نقدّم لك مجموعة متنوعة من الدورات التعليمية المصممة لمساعدتك على
            تطوير مهاراتك في البرمجة، التصميم، اللغات، والمزيد. هدفنا هو توفير
            محتوى بسيط، واضح، ومناسب لجميع المستويات—من المبتدئ إلى المتقدم.
          </p>
          <div className="startd_box">
            <div className="learn_more flex">
              <Link className="" to="/">
                تعرف علي مزيد{" "}
              </Link>
              <div className="play">
                <span>
                  <FaPlay className="faplay" />
                </span>
              </div>
            </div>
            <Link className="buttun" to="/">
              <span>البدا</span>
            </Link>
          </div>
        </div>
      </main>
      <div className="container d3-curses ">
        <div className="boxs_tob flex">
          <div className="box_text">
            <h5>ماذا نقدمه</h5>
            <h3>
              نحن نقدم لك دورة <span> تصميم 3D</span>
            </h3>
            <p>
              {" "}
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <button>اقرا المزيد</button>
          </div>
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس جافا سكريبت"
            imgSrc="/icon-1.png"
          />
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس React"
            imgSrc="/icon-2.png"
          />
        </div>
        <div className="boxs_tob flex">
          <CourseCard
            className=""
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس جافا سكريبت"
            imgSrc="/icon-3.png"
          />
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس React"
            imgSrc="/icon-6.png"
          />
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس React"
            imgSrc="/icon-7.png"
          />
          <CourseCard
            title="كورس التصميم 3D"
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            imgSrc="/icon-5.png"
          />
        </div>
      </div>
      <PartnerCompanies />
      <MethodologyS />
    </div>
  );
}
export default Home;
