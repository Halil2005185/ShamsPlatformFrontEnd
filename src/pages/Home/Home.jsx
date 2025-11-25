import { Link } from "react-router-dom";
import "..//../components/header";
import "../Home/home.css";
import "..//../styles/global.css";
import { FaPlay } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";

function App() {
  return <FaPlay />;
}

function Home() {
  return (
    <div className="g-home">
      <main className="container flex">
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
        <div className="main_img">
          <img src="../../../public/Working-at-Office.png" alt="" />
        </div>
      </main>
      <div className="container d3-curses ">
        <div className="boxs_tob flex">
          <div className="box">
            <img src="../../../public/icon-3.png" alt="" />
            <h4>كورس جافا سكريبت </h4>
            <p>
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <Link className="ReadMore" to="/">
              اقرأ المزيد
              <FaArrowLeft />
            </Link>
          </div>
          <div className="box">
            <img src="../../../public/icon-3.png" alt="" />
            <h4>كورس جافا سكريبت </h4>
            <p>
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <Link className="ReadMore" to="/">
              اقرأ المزيد
              <FaArrowLeft />
            </Link>
          </div>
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
        </div>
        <div className="boxs_tob flex">
          <div className="box">
            <img src="../../../public/icon-3.png" alt="" />
            <h4>كورس جافا سكريبت </h4>
            <p>
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <Link className="ReadMore" to="/">
              اقرأ المزيد
              <FaArrowLeft />
            </Link>
          </div>
          <div className="box">
            <img src="../../../public/icon-3.png" alt="" />
            <h4>كورس جافا سكريبت </h4>
            <p>
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <Link className="ReadMore" to="/">
              اقرأ المزيد
              <FaArrowLeft />
            </Link>
          </div>

          <div className="box">
            <img src="../../../public/icon-3.png" alt="" />
            <h4>كورس جافا سكريبت </h4>
            <p>
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <Link className="ReadMore" to="/">
              اقرأ المزيد
              <FaArrowLeft />
            </Link>
          </div>

          <div className="box">
            <img src="../../../public/icon-3.png" alt="" />
            <h4>كورس جافا سكريبت </h4>
            <p>
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <Link className="ReadMore" to="/">
              اقرأ المزيد
              <FaArrowLeft />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
