import React from "react";
import "./card.css";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function Card({ imageSrc, price, rating, title, description, link }) {
  const filledStars = "★".repeat(rating);
  const emptyStars = "★".repeat(5 - rating);

  return (
    <div className="card">
      <div className="card-image">
        <img src={imageSrc} alt={title} />
      </div>

      <div className="startsAndPrice">
        <div className="price">
          <p>
            <strong>$</strong>
            {price}
          </p>
        </div>

        <div className="starts">
          <p>
           <p>
              <span className="empty-stars">{emptyStars}</span>
              <span>{filledStars}</span>
           </p>

          </p>
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>

        <p className="card-description">{description}</p>

<<<<<<< HEAD
        <div className="readMoreLink">
=======
        {/*  زر الحفظ + اقرأ المزيد */}
        <div className="readMoreRow">
        

>>>>>>> 8091c3e27efbf53d46bdde199b3385e5469fce46
          <Link to={link} className="readMoreLink-inner">
            <p>اقرأ المزيد</p>
            <FaArrowLeft />
          </Link>
<<<<<<< HEAD
=======

            <button
            type="button"
            className={`save-btn-inline ${saved ? "active" : ""}`}
            onClick={() => setSaved(!saved)}
            aria-label="حفظ"
          >
            {saved ? <FaBookmark /> : <FaRegBookmark />}
          </button>
>>>>>>> 8091c3e27efbf53d46bdde199b3385e5469fce46
        </div>
      </div>
    </div>

  );
}

export default Card;