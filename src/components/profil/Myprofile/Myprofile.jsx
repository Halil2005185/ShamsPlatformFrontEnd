import "./Myprofile.css";
import { FaUser, FaPhone, FaGlobe, FaUserTag, FaCalendar } from "react-icons/fa";

function Myprofile({ info_label, info_value }) {
  // Get icon based on label
  const getIcon = (label) => {
    if (label.includes("اسم") || label.includes("مستخدم")) return <FaUser />;
    if (label.includes("هاتف") || label.includes("phone")) return <FaPhone />;
    if (label.includes("دولة") || label.includes("country")) return <FaGlobe />;
    if (label.includes("دور") || label.includes("role")) return <FaUserTag />;
    if (label.includes("تاريخ") || label.includes("date")) return <FaCalendar />;
    return null;
  };

  // بيانات الشخصيه
  return (
    <div className="info-row">
      <div className="info-content">
        <div className="info-header">
          {getIcon(info_label) && <span className="info-icon">{getIcon(info_label)}</span>}
          <span className="info-label">{info_label}</span>
        </div>
        <span className="info-value">{info_value}</span>
      </div>
    </div>
  );
}
export default Myprofile;
