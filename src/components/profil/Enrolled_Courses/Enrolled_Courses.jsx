import { useState } from "react";
import { Link } from "react-router-dom";
import "./Enrolled_Courses.css";

function Enrolled_Courses() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="courses-container">
      <div className="courses-header">
        <ul className="courses-tabs flex">
          <li
            className={activeTab === 0 ? "active" : ""}
            onClick={() => setActiveTab(0)}
          >
            <Link to="/enroled_coureses">الدورات المسجّلة</Link>
          </li>

          <li
            className={activeTab === 1 ? "active" : ""}
            onClick={() => setActiveTab(1)}
          >
            <Link to="/active_coureses">الدورات النشِطة</Link>
          </li>

          <li
            className={activeTab === 2 ? "active" : ""}
            onClick={() => setActiveTab(2)}
          >
            <Link to="/comleted_coureses">جميع الدورات</Link>
          </li>
        </ul>
      </div>

      <div className="courses-content">{/* محتوى كل تبويب */}</div>
    </div>
  );
}

export default Enrolled_Courses;
