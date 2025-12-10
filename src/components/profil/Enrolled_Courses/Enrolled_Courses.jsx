import { useState } from "react";
import { Link } from "react-router-dom";
import "./Enrolled_Courses.css";
import Enroled_couresescard from "./enroled_couresescard";

function Enrolled_Courses() {
  const [activeTab, setActiveTab] = useState(0);

  // هنا البيانات
  const coursesData = [
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 1,
      reviewss: 3,
      lessonsNum: 15,
      titles: "PHP للمبتدئين والمتقدمين",
      studentsNum: 54,
      Percentage: 70,
      reviews: 10,
    },
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 2,
      reviewss: 5,
      lessonsNum: 10,
      titles: "  دورت جافا CSS and HTML",
      studentsNum: 44,
      Percentage: 50,
      reviews: 150,
    },
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 3,
      reviewss: 4,
      lessonsNum: 110,
      titles: "دورات تمريض  و اسعافات اوليه ",
      studentsNum: 120,
      Percentage: 21,
      reviews: 11,
    },
  ];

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

      <div className="courses-content">
        {coursesData.map((course) => (
          <Enroled_couresescard
            key={course.id}
            id={course.id}  
            couresesImg={course.couresesImg}
            titles={course.titles}
            reviewss={course.reviewss}
            title={course.title}
            lessonsNum={course.lessonsNum}
            studentsNum={course.studentsNum}
            Percentage={course.Percentage}
            reviews={course.reviews}
          />
        ))}
      </div>
    </div>
  );
}

export default Enrolled_Courses;
