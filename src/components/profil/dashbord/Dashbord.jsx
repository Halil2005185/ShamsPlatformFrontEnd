// استيراد ملف CSS الخاص بلوحة التحكم
import "../dashbord/Dashbord.css";

// استيراد مكون صندوق لوحة التحكم
import DashbordBox from "../dashbordbox/DashbordBox";

// استيراد مكون الدورات المسجلة
import Enrolled_Courses from "../Enrolled_Courses/Enrolled_Courses";

// مكون Dashbord الرئيسي
function Dashbord({ dashbordData, section }) {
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
        <div>
          <h3>ملفي الشخصي</h3>
          <p>هنا تعرض معلومات الملف الشخصي للمستخدم</p>
        </div>
      )}
      {/* عرض العناصر المحفوظة إذا كان القسم "wishlist" */}
      {section === "wishlist" && (
        <div>
          <h3>المحفوظات</h3>
          <p>هنا تعرض العناصر المحفوظة</p>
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
