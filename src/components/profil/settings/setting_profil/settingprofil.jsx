import UserInfoCard from "../../UserInfoCard";
import "./settingprofil.css"
function Settingprofil() {
  const FullName = "Sami Simeism"; // اسم المستخدم
  return (
    <div className="st-profil-conanier">
      <div className="profil_header">
        <UserInfoCard
          profileImg="/public/prifil.img.png" // صورة المستخدم
          fullName={FullName} // الاسم الكامل
        />
        {/* صورة جانبية للملف الشخصي */}
        <img className="profilimg" src="/public/prifil.img.png" alt="" />
      </div>
    </div>
  );
}
export default Settingprofil;
