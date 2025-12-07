import "./Profile.css";
import "../../styles/global.css";
import UserInfoCard from "../../components/profil/UserInfoCard";
import { FaBook, FaCertificate } from "react-icons/fa";

function Profil() {
  const FullName = "Sami Simeism";

  return (
    <div className="profil container">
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
      <div className="sidebae">
        <div className="dashboard-sidebae">
          <div className="menu-item">
            <h4>
              مرحيا يا
              {FullName}
            </h4>
            <ul>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
              <span>USER</span>
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>{" "}
              <li>
                <FaBook />
                <span>Dashbord</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="dashboard"></div>
      </div>
    </div>
  );
}
export default Profil;
