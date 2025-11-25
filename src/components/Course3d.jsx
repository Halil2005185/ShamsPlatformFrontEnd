import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function CourseCard({ title, description, imgSrc }) {
  return (
    <div className="box">
      <img src={imgSrc} alt={title} />
      <h4>{title}</h4>
      <p>{description}</p>
      <Link className="ReadMore" to="/">
        اقرأ المزيد <FaArrowLeft />
      </Link>
    </div>
  );
}

export default CourseCard;
