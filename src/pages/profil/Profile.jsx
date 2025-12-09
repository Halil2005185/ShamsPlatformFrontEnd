import "./Profile.css";
import "../../styles/global.css";
import UserInfoCard from "../../components/profil/UserInfoCard";
import { FaUser, FaBook, FaCertificate } from "react-icons/fa";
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
      color: "#1dcffc",
    },
    { iconkreis: <FaUser />, number: 1, name: "المستخدمين", color: "#ac01ff" },
  ];

  const menuLinks = [
    { label: "مركز التحكم", icon: <FaBook />, path: "/" },
    { label: "الدورات", icon: <FaBook />, path: "/" },
    { label: "ملفي الشخصي", icon: <FaBook />, path: "/" },
    { label: "المحفوظات", icon: <FaBook />, path: "/" },
    { label: "المميز", icon: <FaBook />, path: "/" },
    { label: "محاولاتي في الاختبار", icon: <FaBook />, path: "/" },
    { label: "الطلبات", icon: <FaBook />, path: "/" },
  ];

  const userLinks = [
    { label: "الاعدادات", icon: <FaBook />, path: "/" },
    { label: "تسجيل خروج", icon: <FaBook />, path: "/" },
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

              <h4 className="userspan">تعديل</h4>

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
  );
}
export default Profil;
