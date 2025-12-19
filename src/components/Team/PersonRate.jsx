import "../../pages/Team/Team.css";
import { FaStar } from "react-icons/fa";

function PersonRate({ img, text, title, name }) {
  return (
    <div className="Person">
      <div className="person-card">
        {/* المحتوى على اليمين */}
        <div className="person-info">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} color="#FFD700" />
            ))}
          </div>
          <p className="person-name">{name}</p>
          <p className="person-text">{text}</p>
          <p className="person-title">{title}</p>
        </div>
         <div className="person-image">
          <img
            src={img} alt="" width={"70px"} style={{ borderRadius: "50%", userSelect: "none" }}
            className="profile-img"
          />
        </div>
      </div>
    </div>
  );
}
export default PersonRate;