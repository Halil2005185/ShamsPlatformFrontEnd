import Stars from "./stars";
import BookmarkBtn from "./fibookmarkbtn";
import { FaBook, FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./cursesMain.css";

function Enroled_couresescard({
  id,
  couresesImg,
  title,
  titles,
  lessonsNum,
  studentsNum,
  iconColor,
}) {
  return (
    <div className="enroled_couresescard">
      {/* صورة الدورة */}
      <Link to={`/CardsOfCoursess/${id}`}>
        <img src={couresesImg} alt={title} />
      
      {/* سطر العنوان + أيقونة الحفظ */}
      <div className="card-top">
        <h2 className="course-title">{titles}</h2>
       <span
        className="Fibookmark"
        onClick={(e) => {
          e.preventDefault();
          e.stopDefault();
}}>

  {iconColor ? (
    <BookmarkBtn fixedColor={iconColor} />
  ) : (
    <BookmarkBtn />
  )}
</span>
      </div>

      {/* عدد الدروس والطلاب */}
      <div className="numberOfStudents">
        <div className="lessons">
          <span>الدروس</span>
          {lessonsNum}
          <FaBook />
        </div>

        <div className="stundents">
          <span>الطلاب</span>
          {studentsNum}
          <FaUsers />
        </div>
      </div>

      {/* نسبة الإنجاز 
      <div className="comolete">
        <div className="completenamber">
          <span>مكتمل</span>
          <span>{Percentage}%</span>
        </div>

        <span
          className="copleteline"
          style={{ "--lineWidth": `${Percentage}%` }}
        ></span>
      </div>
      */}
      </Link>
    </div>
  );
}

export default Enroled_couresescard;
