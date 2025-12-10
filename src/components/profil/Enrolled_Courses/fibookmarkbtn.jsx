// استيراد useState لإدارة حالة الزر
import { useState } from "react";
// استيراد أيقونة العلامة المرجعية (Bookmark) من react-icons
import { FiBookmark } from "react-icons/fi";

// مكون زر الحفظ / المفضلة
export default function BookmarkBtn() {
  // state لتحديد إذا كان العنصر محفوظ أم لا
  const [saved, setSaved] = useState(false);

  return (
    <div 
      onClick={() => setSaved(!saved)} // عند الضغط على الزر يتم قلب حالة الحفظ
      style={{ 
        cursor: "pointer", // تغير المؤشر عند المرور على الزر
        transition: "transform 0.15s ease" // تأثير التحريك عند الضغط
      }}
      // تأثير التصغير عند الضغط على الزر
      onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.85)"}
      // العودة للحجم الطبيعي عند رفع الضغط
      onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
    >
      {/* أيقونة Bookmark */}
      <FiBookmark 
        size={24} // حجم الأيقونة
        color={saved ? "#facc15" : "#555"} // إذا محفوظة يصبح لونها أصفر، وإلا رمادي
      />
    </div>
  );
}
