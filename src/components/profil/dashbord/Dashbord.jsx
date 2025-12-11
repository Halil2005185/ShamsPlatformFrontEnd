// استيراد ملف CSS الخاص بلوحة التحكم
import "../dashbord/Dashbord.css";

// استيراد مكون صندوق لوحة التحكم
import DashbordBox from "../dashbordbox/DashbordBox";
import Myprofil from "../Myprofil/Myprofil";
// استيراد مكون الدورات المسجلة
import Enrolled_Courses from "../Enrolled_Courses/allcureses";
import Wishlist from "../Wishlist/wishlist";

// مكون Dashbord الرئيسي
function Dashbord({ dashbordData, section }) {
  const ativcarddata = [
    {
      info_label: " تاريخ البدا",
      info_value: "February 25, 2025 6:01 am",
    },
    {
      info_label: " الاسم ",
      info_value: "سامي ",
    },
    {
      info_label: " الكنيه ",
      info_value: "سميسمم ",
    },
    {
      info_label: " اسم المستخدم ",
      info_value: "سامي ",
    },
    {
      info_label: " الاسم ",
      info_value: "sami-963 ",
    },
    {
      info_label: " الايميل ",
      info_value: "simesmsami@gmail.com ",
    },
    {
      info_label: " رقم الجوال ",
      info_value: "+49 15210379018 ",
    },
    {
      info_label: " نبده عني ",
      info_value:
        " مرحبًا! اسمي سامي وأنا مبرمج شغوف وطموح. أتمتع بمهارات قوية في تطوير الويب والبرمجيات، وأسعى دائمًا لتحويل الأفكار إلى مشاريع واقعية ومبتكرة. أؤمن بالعمل الجاد والتعلم المستمر لتحقيق النجاح وإحداث فرق حقيقي في المجال التقني.  ",
    },
  ];
  const WishlistData = [
    {
      couresesImg: "/public/course-online-02.jpg", // صورة الدورة
      id: 1, // معرف الدورة
      reviewss: 3, // تقييم النجوم
      lessonsNum: 15, // عدد الدروس
      titles: "PHP للمبتدئين والمتقدمين", // عنوان الدورة المعروض
      studentsNum: 54, // عدد الطلاب
      Percentage: 2, // نسبة الإنجاز
      reviews: 10, //
    },
    {
      couresesImg: "/public/course-online-02.jpg", // صورة الدورة
      id: 1, // معرف الدورة
      reviewss: 3, // تقييم النجوم
      lessonsNum: 15, // عدد الدروس
      titles: "PHP للمبتدئين والمتقدمين", // عنوان الدورة المعروض
      studentsNum: 54, // عدد الطلاب
      Percentage: 2, // نسبة الإنجاز
      reviews: 10, //
    },
  ];
  return (
    <div className="dashobrd-contaniner">
      {" "}
      {/* الحاوية الرئيسية للوحة التحكم */}
      {/* رأس لوحة التحكم */}
      <div className="dashbord-header">
        <h4>لوحه التحكم</h4>
      </div>
      {/* عرض صناديق لوحة التحكم فقط إذا كان القسم "dashboard" */}
      {section === "dashboard" && (
        <div className="dashbord-boxs">
          {" "}
          {/* حاوية الصناديق */}
          {dashbordData.map((item, index) => (
            <DashbordBox
              key={index} // المفتاح الفريد لكل عنصر في الماب
              iconkreis={item.iconkreis} // أيقونة الصندوق
              number={item.number} // الرقم أو القيمة المعروضة في الصندوق
              name={item.name} // اسم الصندوق
              color={item.color} // لون الصندوق
            />
          ))}
        </div>
      )}
      {/* عرض الدورات المسجلة إذا كان القسم "courses" */}
      {section === "courses" && (
        <div className="enrolled_Courses">
          <Enrolled_Courses /> {/* مكون الدورات */}
        </div>
      )}
      {/* عرض الشهادات إذا كان القسم "certificates" */}
      {section === "certificates" && (
        <div>
          <h3>الشهادات</h3>
          <p>هنا تعرض الشهادات الخاصة بالمستخدم</p>
        </div>
      )}
      {/* عرض معلومات الملف الشخصي إذا كان القسم "profile" */}
      {section === "profile" && (
        <div className="personal-info-section">
          {ativcarddata.map((coursea) => (
            <Myprofil
              info_label={coursea.info_label}
              info_value={coursea.info_value}
            />
          ))}
        </div>
      )}
      {/* عرض العناصر المحفوظة إذا كان القسم "wishlist" */}
      {section === "wishlist" && (
        <div className="courses-content">
          {WishlistData.map((course) => (
            <Wishlist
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
        </div>
      )}
      {/* عرض العناصر المميزة إذا كان القسم "featured" */}
      {section === "featured" && (
        <div>
          <h3>المميز</h3>
          <p>هنا تعرض العناصر المميزة</p>
        </div>
      )}
      {/* عرض نتائج الاختبارات إذا كان القسم "quiz" */}
      {section === "quiz" && (
        <div>
          <h3>محاولاتي في الاختبار</h3>
          <p>هنا تعرض نتائج الاختبارات</p>
        </div>
      )}
      {/* عرض الطلبات إذا كان القسم "orders" */}
      {section === "orders" && (
        <div>
          <h3>الطلبات</h3>
          <p>هنا تعرض الطلبات</p>
        </div>
      )}
      {/* عرض الاعدادات إذا كان القسم "settings" */}
      {section === "settings" && (
        <div>
          <h3>الاعدادات</h3>
          <p>هنا يمكن تعديل الاعدادات</p>
        </div>
      )}
      {/* عرض تسجيل الخروج إذا كان القسم "logout" */}
      {section === "logout" && (
        <div>
          <h3>تسجيل الخروج</h3>
          <p>تم تسجيل الخروج</p>
        </div>
      )}
    </div>
  );
}

// تصدير المكون لاستخدامه في أجزاء أخرى من التطبيق
export default Dashbord;
