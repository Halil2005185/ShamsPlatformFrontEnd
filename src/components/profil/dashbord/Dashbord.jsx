// استيراد ملف CSS الخاص بلوحة التحكم
import "../dashbord/Dashbord.css";
import { Link } from "react-router-dom"; // لربط الصفحات داخل التطبيق

// استيراد مكون صندوق لوحة التحكم
import DashbordBox from "../dashbordbox/DashbordBox";
import Myprofile from "../Myprofile/Myprofile";
// استيراد مكون الدورات المسجلة
import CursersMain from "../Enrolled_Courses/cursersMain";
import Wishlist from "../Wishlist/wishlist";
import OderHistory from "../oirder_history/orderHistory";
import SettingsMain from "../settings/settingsMain";
import { Navigate } from "react-router-dom";

// مكون Dashbord الرئيسي
function Dashbord({
  dashbordData,
  section,
  userCourses = [],
  allCourses = [],
  loading = false,
  user = null,
}) {
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "غير متوفر";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  // Create profile data from user object
  const profileData = user
    ? [
        {
          info_label: "الاسم الأول",
          info_value: user.firstName || "غير متوفر",
        },
        {
          info_label: "الاسم الأخير",
          info_value: user.lastName || "غير متوفر",
        },
        {
          info_label: "اسم المستخدم",
          info_value: user.username || "غير متوفر",
        },
        {
          info_label: "رقم الهاتف",
          info_value: user.phone || "غير متوفر",
        },
        {
          info_label: "الدولة",
          info_value: user.country || "غير متوفر",
        },
        {
          info_label: "الدور",
          info_value:
            user.role === "student"
              ? "طالب"
              : user.role === "teacher"
              ? "مدرس"
              : user.role || "غير متوفر",
        },
        {
          info_label: "تاريخ التسجيل",
          info_value: formatDate(user.createdAt),
        },
      ]
    : [];

  return (
    <div className="dashbord-contaniner">
      {" "}
      {/* الحاوية الرئيسية للوحة التحكم */}
      {/* رأس لوحة التحكم 
      <div className="dashbord-header">
        <h4>لوحه التحكم</h4>
      </div>
      */}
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
          <CursersMain
            userCourses={userCourses}
            allCourses={allCourses}
            user={user}
            loading={loading}
          />{" "}
          {/* مكون الدورات */}
        </div>
      )}
      {/* عرض معلومات الملف الشخصي إذا كان القسم "profile" */}
      {section === "profile" && (
        <div className="personal-info-section">
          {profileData.length > 0 ? (
            profileData.map((item, index) => (
              <Myprofile
                key={index}
                info_label={item.info_label}
                info_value={item.info_value}
              />
            ))
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "20px",
                color: "var(--color-text-muted)",
              }}
            >
              لا توجد معلومات متاحة
            </div>
          )}
        </div>
      )}
      {/* عرض العناصر المحفوظة إذا كان القسم "wishlist" */}
      {section === "wishlist" && (
        <div className="wishlist_c">
          <Wishlist /> {/* مكون الدورات */}
        </div>
      )}
      {/* عرض الطلبات إذا كان القسم "orders" */}
      {section === "orders-stob" && (
        <div className="OderHistory">
          <OderHistory /> {/* مكون الدورات */}
        </div>
      )}
      {/* عرض الاعدادات إذا كان القسم "settings" */}
      {section === "settings" && (
        <div className="SettingsMain">
          <SettingsMain /> {/* مكون الدورات */}
        </div>
      )}
      {/* عرض تسجيل الخروج إذا كان القسم "logout" */}
      {section === "logout" && <Navigate to="/LongIn" />}
    </div>
  );
}

// تصدير المكون لاستخدامه في أجزاء أخرى من التطبيق
export default Dashbord;
