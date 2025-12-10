// Enroled_couresescard.jsx
import Stars from "./stars";
import Fibookmark from "./fibookmarkbtn";
import { FaBook } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";

function Enroled_couresescard({
  id,
  couresesImg,
  title,
  titles,
  reviewss,
  lessonsNum,
  studentsNum,
  Percentage,
  link,
  reviews,
}) {
  return (
    <Link to= {`/CardsOfCoursess/${id}`} className="enroled_couresescard">
      <img src={couresesImg} alt={title} />
      <div className="reviews">
        <Stars rating={reviewss} />
        <span>(التقيمات {reviews})</span>
        {/* مي مشان زر الحفظ */}
        <span className="Fibookmark">
          <Fibookmark />
        </span>
      </div>
      <h2>{titles}</h2>
      <div className="numberOfStudents">
        <div className="lessons">
          <span>الدورس</span>
          {lessonsNum}
          <FaBook />
        </div>
        <div className="stundents">
          <span>الطلاب</span>
          {studentsNum}
          <FaUsers />
        </div>
      </div>
      <div className="comolete">
        <div className="completenamber flex">
          <span>مكتمل</span>
          <span>{Percentage}%</span>
        </div>
        <span
          className="copleteline"
          style={{ "--lineWidth": `${Percentage}%` }}
        ></span>
      </div>
      <div className="dawnlaad">
        <Link to={link}>
          <p> تنزيل الشهادة</p>
        </Link>
      </div>
    </Link>
  );
}

export default Enroled_couresescard;
