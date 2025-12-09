import "./Profile.css";
import "../../styles/global.css";
import UserInfoCard from "../../components/profil/UserInfoCard";
import { FaUser, FaBook, FaCertificate } from "react-icons/fa";
import {
  LuLayoutDashboard, // Dashboard
  LuUser, // My Profile
  LuBookOpen, // Enrolled Courses
  LuBookmark, // Wishlist
  LuStar, // Reviews
  LuSmile, // My Quiz Attempts
  LuFileText, // Order History
  LuSettings, // Settings
  LuLogOut, // Logout
} from "react-icons/lu";

import { Link } from "react-router-dom";
import Dashbord from "../../components/profil/dashbord/Dashbord";

function Profil() {
  const FullName = "Sami Simeism";

  const dashbordData = [
    {
      iconkreis: <FaBook />,
      number: 10,
      name: "الدورات",
      color: "#ac01ff",
    },
    {
      iconkreis: <FaCertificate />,
      number: 4,
      name: "الشهادات",
      color: "#1dcffd",
    },
    {
      iconkreis: <FaCertificate />,
      number: 4,
      name: "الشهادات",
      color: "#1dcfbc",
    },
    {
      iconkreis: <FaCertificate />,
      number: 4,
      name: "الشهادات",
      color: "#1d4ffc",
    },
    {
      iconkreis: <FaCertificate />,
      number: 4,
      name: "الشهادات",
      color: "#1dccfc",
    },
    { iconkreis: <FaUser />, number: 1, name: "المستخدمين", color: "#ac01ff" },
  ];

  const menuLinks = [
    { label: "مركز التحكم", icon: <LuLayoutDashboard />, path: "/" },
    { label: "الدورات", icon: <LuBookOpen />, path: "/" },
    { label: "ملفي الشخصي", icon: <LuUser />, path: "/" },
    { label: "المحفوظات", icon: <LuBookmark />, path: "/" },
    { label: "المميز", icon: <LuStar />, path: "/" },
    { label: "محاولاتي في الاختبار", icon: <LuSmile />, path: "/" },
    { label: "الطلبات", icon: <LuFileText />, path: "/" },
  ];

  const userLinks = [
    { label: "الاعدادات", icon: <LuSettings />, path: "/" },
    { label: "تسجيل خروج", icon: <LuLogOut />, path: "/" },
  ];

  return (
    <div className="profil flex container">
      <div className="profil_header">
        <UserInfoCard
          profileImg="/public/prifil.img.png"
          fullName={FullName}
          coursesNum={5}
          certNum={4}
          courseIcon={<FaBook />}
          certIcon={<FaCertificate />}
        />
        <img className="profilimg" src="/public/prifil.img.png" alt="" />
      </div>
      <div className="bacsidebae">
        <div className="sidebae flex">
          <div className="dashboard-sidebae">
            <div className="menu-item">
              <h4>
                مرحبا:
                {FullName}
              </h4>
              <ul>
                {menuLinks.map((item, index) => (
                  <li key={index}>
                    <Link className=" linksboxMenu " to={item.path}>
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}

                <h5 className="userspan">تعديل</h5>

                {userLinks.map((item, index) => (
                  <li key={index}>
                    <Link to={item.path}>
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mainn">
            <Dashbord dashbordData={dashbordData} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Profil;
