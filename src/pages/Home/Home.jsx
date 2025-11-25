import { Link } from "react-router-dom";
import CourseCard from "../../components/CourseCard";
import "..//../components/header";
import "../Home/home.css";
import "..//../styles/global.css";
import { FaPlay } from "react-icons/fa";

function App() {
  return <FaPlay />;
}

function Home() {
  return (
    <main className="container flex">
      <div className="main_text">
        <p>اصنع تصميمًا مثاليًا</p>
        <h3>
          دعونا نتعلم <span> التصميم 3D </span> بسرعة وبطريقة إبداعية
        </h3>
        <p>
          نقدّم لك مجموعة متنوعة من الدورات التعليمية المصممة لمساعدتك على تطوير
          مهاراتك في البرمجة، التصميم، اللغات، والمزيد. هدفنا هو توفير محتوى
          بسيط، واضح، ومناسب لجميع المستويات—من المبتدئ إلى المتقدم.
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
  );
}
export default Home;
