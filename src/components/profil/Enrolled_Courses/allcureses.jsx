// استيراد الهooks والمكونات والأيقونات
import { useState } from "react";
import { Link } from "react-router-dom";
import "./allcureses.css"; // CSS خاص بالدورات
import Enroled_couresescard from "./Enroled_couresescard";
import Ativcardcard from "./active_courserCard";
function all_cursers() {
  const [activeTab, setActiveTab] = useState(0);
  // state لتحديد التبويب النشط: 0 = المسجّلة، 1 = النشِطة، 2 = جميع الدورات

  // بيانات الدورات
  const coursesData = [
    {
      couresesImg: "/public/course-online-02.jpg", // صورة الدورة
      id: 1, // معرف الدورة
      reviewss: 3, // تقييم النجوم
      lessonsNum: 15, // عدد الدروس
      titles: "PHP للمبتدئين والمتقدمين", // عنوان الدورة المعروض
      studentsNum: 54, // عدد الطلاب
      Percentage: 70, // نسبة الإنجاز
      reviews: 10, // عدد التقييمات
    },
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 2,
      reviewss: 5,
      lessonsNum: 10,
      titles: "دورت جافا CSS and HTML",
      studentsNum: 44,
      Percentage: 50,
      reviews: 150,
    },
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 3,
      reviewss: 4,
      lessonsNum: 110,
      titles: "دورات تمريض  و اسعافات اوليه",
      studentsNum: 120,
      Percentage: 21,
      reviews: 11,
    },
  ];
  const coursesDataActiv = [
    {
      couresesImg: "/public/course-online-02.jpg", // صورة الدورة
      id: 1, // معرف الدورة
      reviewss: 3, // تقييم النجوم
      lessonsNum: 15, // عدد الدروس
      titles: "PHP للمبتدئين والمتقدمين", // عنوان الدورة المعروض
      studentsNum: 54, // عدد الطلاب
      reviews: 10, // عدد التقييمات
      newpreis: 40,
      moneta: "TL",
      vetuspreis: 50,
    },
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 2,
      reviewss: 5,
      lessonsNum: 10,
      titles: "دورت جافا CSS and HTML",
      studentsNum: 44,
      reviews: 150,
      newpreis: 40,
      moneta: "TL",
      vetuspreis: 50,
    },
    {
      couresesImg: "/public/course-online-02.jpg",
      id: 3,
      reviewss: 4,
      lessonsNum: 110,
      titles: "دورات تمريض  و اسعافات اوليه",
      studentsNum: 120,
      reviews: 11,
      newpreis: 40,
      moneta: "TL",
      vetuspreis: 50,
    },
  ];

  return (
    <div className="courses-container">
      {" "}
      {/* الحاوية الرئيسية للدورات */}
      {/* تبويبات الدورات */}
      <div className="courses-header">
        <ul className="courses-tabs flex">
          {/* تبويب الدورات المسجّلة */}
          <li
            className={activeTab === 0 ? "active" : ""}
            onClick={() => setActiveTab(0)} // عند الضغط يتم تفعيل التبويب
          >
            الدورات المسجّلة
          </li>

          {/* تبويب الدورات النشِطة */}
          <li
            className={activeTab === 1 ? "active" : ""}
            onClick={() => setActiveTab(1)}
          >
            الدورات النشِطة
          </li>

          {/* تبويب جميع الدورات */}
          <li
            className={activeTab === 2 ? "active" : ""}
            onClick={() => setActiveTab(2)}
          >
            جميع الدورات
          </li>
        </ul>
      </div>
      {/* محتوى الدورات */}
      <div className="courses-content">
        {activeTab === 1 &&
          coursesData.map((course) => (
            <Enroled_couresescard
              key={course.id}
              id={course.id}
              couresesImg={course.couresesImg}
              titles={course.titles}
              reviewss={course.reviewss}
              lessonsNum={course.lessonsNum}
              studentsNum={course.studentsNum}
              Percentage={course.Percentage}
              reviews={course.reviews}
            />
          ))}
        {activeTab === 0 &&
          coursesDataActiv.map((course) => (
            <Ativcardcard
              key={course.id} // المفتاح الفريد
              id={course.id}
              couresesImg={course.couresesImg} // صورة الدورة
              titles={course.titles} // عنوان الدورة
              reviewss={course.reviewss} // تقييم النجوم
              title={course.title} // alt للصورة (قد تحتاج تعديل لأنه undefined هنا)
              lessonsNum={course.lessonsNum} // عدد الدروس
              reviews={course.reviews} // عدد التقييمات
              newpreis={course.newpreis} // عدد التقييمات
              vetuspreis={course.vetuspreis} // عدد التقييمات
              moneta={course.moneta} // عدد التقييمات
            />
          ))}
      </div>
    </div>
  );
}

// تصدير المكون لاستخدامه في أجزاء أخرى من التطبيق
export default all_cursers;
