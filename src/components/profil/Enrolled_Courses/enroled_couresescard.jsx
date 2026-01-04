// استيراد المكونات والأيقونات اللازمة
import Stars from "./stars"; // مكون عرض التقييم بالنجوم
import BookmarkBtn from "./fibookmarkbtn"; // زر الحفظ أو الإضافة للمفضلة
import { FaBook } from "react-icons/fa"; // أيقونة الدروس
import { FaUsers } from "react-icons/fa"; // أيقونة الطلاب
import { Link } from "react-router-dom"; // لربط الصفحات داخل التطبيق
import "./cursesMain.css";
// مكون بطاقة الدورة المسجلة
function Enroled_couresescard({
  id, // معرف الدورة لربطه بالرابط
  couresesImg, // صورة الدورة
  title, // عنوان الدورة (لـ alt الصورة)
  titles, // العنوان المعروض في البطاقة
  lessonsNum, // عدد الدروس
  studentsNum, // عدد الطلاب المسجلين
  Percentage, // نسبة الإنجاز
    iconColor,
}) {
  return (
    // الرابط الكامل للبطاقة يؤدي إلى صفحة تفاصيل الدورة
    <div className="enroled_couresescard">
      {/* صورة الدورة */}
      <Link to={`/CardsOfCoursess/${id}`}>
        <img src={couresesImg} alt={title} />
      </Link>
      {/*<div className="reviews">
        <Stars rating={reviewss} /> 
        <span>(التقيمات {reviews})</span> 
           <span className="Fibookmark">
          {iconColor ? <BookmarkBtn fixedColor={iconColor} /> : <BookmarkBtn />}
        </span>
      </div>
      */}

  {/* سطر العنوان + أيقونة الحفظ */}
  <div className="card-top">
    <h2 className="course-title">{titles}</h2>
    <span className="Fibookmark">
      {iconColor ? (
        <BookmarkBtn fixedColor={iconColor} />
      ) : (
        <BookmarkBtn />
      )}
    </span>
  </div>

      {/* عدد الدروس وعدد الطلاب */}
      <div className="numberOfStudents">
        <div className="lessons">
          <span>الدورس</span>
          {lessonsNum} {/* عدد الدروس */}
          <FaBook /> {/* أيقونة الكتاب */}
        </div>
        <div className="stundents">
          <span>الطلاب</span>
          {studentsNum} {/* عدد الطلاب */}
          <FaUsers /> {/* أيقونة الطلاب */}
        </div>
      </div>
      {/* قسم الإنجاز والنسبة المئوية */}
      <div className="comolete">
        <div className="completenamber flex">
          <span>مكتمل</span>
          <span>{Percentage}%</span> {/* النسبة المئوية للإنجاز */}
        </div>
        {/* الخط الذي يمثل نسبة الإنجاز */}
        <span
          className="copleteline"
          style={{ "--lineWidth": `${Percentage}%` }}
        ></span>
      </div>
      {/* رابط تنزيل الشهادة 
      <div className="dawnlaad">
        <Link to={link}>
          <p> تنزيل الشهادة</p>
        </Link>
      </div>
      */}
    </div>
  );
}
export default Enroled_couresescard;
