// استيراد الهooks والمكونات والأيقونات
import { useState } from "react";
import "./cursesMain.css"; // CSS خاص بالدورات
import Ativcardcard from "./active_courserCard";
import Allcuourses from "./allcuourses";
import SavedCourses from "./savedCourses";
function CursersMain({
  userCourses = [],
  allCourses = [],
  user = null,
  loading = false,
}) {
  const [activeTab, setActiveTab] = useState(0);
  // state لتحديد التبويب النشط: 0 = النشِطة، 1 = جميع الدورات، 2 = المحفوظات

  // بيانات الدورات

  return (
    <div className="courses-container">
      {" "}
      {/* الحاوية الرئيسية للدورات */}
      {/* تبويبات الدورات */}
      <div className="courses-header">
        <ul className="courses-tabs flex">
          {/* تبويب الدورات النشِطة */}

          <li
            className={activeTab === 0 ? "active" : ""}
            onClick={() => setActiveTab(0)}
          >
            الدورات النشِطة
          </li>
          {/* تبويب جميع الدورات */}

          <li
            className={activeTab === 1 ? "active" : ""}
            onClick={() => setActiveTab(1)} // عند الضغط يتم تفعيل التبويب
          >
            جميع الدورات{" "}
          </li>
          {/* تبويب الدورات المحفوظة */}
          <li
            className={activeTab === 2 ? "active" : ""}
            onClick={() => setActiveTab(2)}
          >
            المحفوظات
          </li>
        </ul>
      </div>
      {/* محتوى الدورات */}
      <div className="courses-content">
        {activeTab === 0 && (
          <Ativcardcard userCourses={userCourses} loading={loading} onSaveChange={() => {}} />
        )}
        {activeTab === 1 && (
          <Allcuourses allCourses={allCourses} user={user} loading={loading} onSaveChange={() => {}} />
        )}
        {activeTab === 2 && (
          <SavedCourses user={user} loading={loading} />
        )}
      </div>
    </div>
  );
}

// تصدير المكون لاستخدامه في أجزاء أخرى من التطبيق
export default CursersMain;
