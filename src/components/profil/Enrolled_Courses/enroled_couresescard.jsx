import Stars from "./stars";
import BookmarkBtn from "./fibookmarkbtn";
import { FaBook, FaUsers, FaLock, FaUnlock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./cursesMain.css";

function Enroled_couresescard({
  id,
  couresesImg,
  title,
  titles,
  lessonsNum,
  studentsNum,
  iconColor,
  isEnrolled = true,
  onSaveChange,
}) {
  const navigate = useNavigate();

  const handleEnrollClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/courses/${id}`);
  };

  return (
    <div
      className={`enroled_couresescard ${!isEnrolled ? "not-enrolled" : ""}`}
    >
      <Link
        to={isEnrolled ? `/CardsOfCoursess/${id}` : `/courses/${id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        {/* صورة الدورة */}
        <div className="course-image-wrapper">
          <img src={couresesImg} alt={title || titles} />
          {!isEnrolled && (
            <div className="enrollment-overlay">
              <FaUnlock className="unlock-icon" />
            </div>
          )}
        </div>

        {/* سطر العنوان + أيقونة الحفظ */}
        <div className="card-top">
          <h2 className="course-title">{titles}</h2>
          <span
            className="Fibookmark"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            {iconColor ? (
              <BookmarkBtn fixedColor={iconColor} courseId={id} onSaveChange={onSaveChange} />
            ) : (
              <BookmarkBtn courseId={id} onSaveChange={onSaveChange} />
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

        {/* Enrollment Button for non-enrolled courses */}
        {!isEnrolled && (
          <div className="enrollment-section" onClick={handleEnrollClick}>
            <button className="enroll-button">
              <span>سجل الآن</span>
              <FaUnlock />
            </button>
          </div>
        )}
      </Link>
    </div>
  );
}

export default Enroled_couresescard;
