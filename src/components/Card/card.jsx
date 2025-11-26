import React from "react";
import "./card.css";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
function Card() {
  return (
    <div className="card">
      <div className="card-image">
        <img
          src="/cardImag.jpg"
          alt="Card image"
        />
      </div>

       <div className="startsAndPrice">
         <div className="price">
            <p><strong>$</strong>72.00</p>
          </div>

          <div className="starts">
            <p> <span>★</span>★★★★</p>
          </div>
       </div>

      <div className="card-contetn">
        <h3 className="card-title">كرت الدورات</h3>
        <p className="card-description">
         لوريم إيبسوم دولور سيت أميت،.
        </p>
         <div className="readMoreLink">
                <Link to={""} className="flex">
                    <p>اقرأ المزيد</p>
                    <FaArrowLeft />
                </Link>
        </div>
      </div>
    </div>
  );
}

export default Card;
