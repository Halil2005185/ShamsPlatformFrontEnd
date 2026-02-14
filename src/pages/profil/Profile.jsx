// استيراد useState وuseEffect لإدارة الحالة
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TeamBanner from "../../components/team-banner/team-banner.jsx";
// استيراد CSS
import "./Profile.css";
import "../../styles/global.css";
// استيراد بطاقة معلومات المستخدم

import { FaUser, FaBook, FaCertificate } from "react-icons/fa";
import {
  LuUser, // أيقونة الملف الشخصي
  LuBookOpen, // أيقونة الدورات المسجّلة:
  LuLogOut, // أيقونة تسجيل الخروج
} from "react-icons/lu";

// استيراد مكون لوحة التحكم
import Dashbord from "../../components/profil/dashbord/Dashbord";
import { useAuth } from "../../context/AuthContext";
import { getUserCourses, getCourses } from "../../api/courses";
import { logoutUser } from "../../api/auth";
import LogoutConfirmModal from "../../components/profil/LogoutConfirmModal";
import ProfileSkeleton from "../../components/skeletons/ProfileSkeleton";

function Profil() {
  const { user, isAuthenticated, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [userCourses, setUserCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Redirect to login if not authenticated (only after auth loading is complete)
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/LongIn");
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Fetch user courses and all courses when component loads
  useEffect(() => {
    const fetchCourses = async () => {
      if (user?._id) {
        try {
          setLoading(true);
          // Fetch user enrolled courses
          const enrolledCourses = await getUserCourses(user._id);
          setUserCourses(enrolledCourses);

          // Fetch all available courses
          const allCoursesData = await getCourses();
          setAllCourses(allCoursesData);
        } catch (error) {
          console.error("Failed to fetch courses:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    if (isAuthenticated && user?._id) {
      fetchCourses();
    }
  }, [user, isAuthenticated]);

  // Get user full name
  const FullName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.username || "المستخدم";

  // state لتحديد القسم المعروض حاليًا
  const [activeSection, setActiveSection] = useState("courses");

  // Handle logout confirmation
  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  // Confirm logout
  const handleLogoutConfirm = () => {
    logout();
    logoutUser();
    setShowLogoutModal(false);
    navigate("/LongIn");
  };

  // Cancel logout
  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  // Show loading while checking authentication
  if (authLoading) {
    return <ProfileSkeleton />;
  }

  // بيانات الصناديق في لوحة التحكم
  const dashbordData = [];

  // روابط القائمة الرئيسية
  const menuLinks = [
    { label: "الدورات", icon: <LuBookOpen />, section: "courses" },
    { label: "ملفي الشخصي", icon: <LuUser />, section: "profile" },
  ];

  return (
    <div className="profil-page-wrapper">
      {/* Team Banner at the top */}
      <div className="profil-team-banner">
        <TeamBanner text="تم تطوير هذه الصفحة من قبل الطالب سامي" />
      </div>

      {/* Main Container */}
      <div className="profil-main-container">
        {/* Left Sidebar - Navigation */}
        <aside className="profil-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-avatar">
              <img
                src="/public/prifil.img.png"
                alt={FullName}
                className="sidebar-avatar-img"
              />
            </div>
            <h3 className="sidebar-username">{FullName}</h3>
            <p className="sidebar-role">طالب</p>
          </div>

          <nav className="sidebar-nav">
            {menuLinks.map((item, index) => (
              <button
                key={index}
                className={`sidebar-nav-item ${
                  activeSection === item.section ? "active" : ""
                }`}
                onClick={() => setActiveSection(item.section)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
            <div className="sidebar-divider"></div>
            <button
              className="sidebar-nav-item logout-item"
              onClick={handleLogoutClick}
            >
              <span className="nav-icon">
                <LuLogOut />
              </span>
              <span className="nav-label">تسجيل خروج</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="profil-main-content">
          {/* Student Info Section - Redesigned */}
          {activeSection === "profile" && (
            <div className="student-info-section">
              <div className="info-section-header">
                <h2>معلوماتي الشخصية</h2>
                <p>إدارة معلومات حسابك الشخصي</p>
              </div>
              <div className="info-cards-grid">
                <div className="info-card">
                  <div className="info-card-icon">
                    <FaUser />
                  </div>
                  <div className="info-card-content">
                    <label>الاسم الكامل</label>
                    <p>{FullName}</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-card-icon">
                    <FaUser />
                  </div>
                  <div className="info-card-content">
                    <label>اسم المستخدم</label>
                    <p>{user?.username || "غير متوفر"}</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-card-icon">
                    <FaBook />
                  </div>
                  <div className="info-card-content">
                    <label>عدد الدورات المسجلة</label>
                    <p>{userCourses.length} دورة</p>
                  </div>
                </div>
                {user?.phone && (
                  <div className="info-card">
                    <div className="info-card-icon">
                      <FaUser />
                    </div>
                    <div className="info-card-content">
                      <label>رقم الهاتف</label>
                      <p>{user.phone}</p>
                    </div>
                  </div>
                )}
                {user?.country && (
                  <div className="info-card">
                    <div className="info-card-icon">
                      <FaUser />
                    </div>
                    <div className="info-card-content">
                      <label>الدولة</label>
                      <p>{user.country}</p>
                    </div>
                  </div>
                )}
                {user?.role && (
                  <div className="info-card">
                    <div className="info-card-icon">
                      <FaCertificate />
                    </div>
                    <div className="info-card-content">
                      <label>الدور</label>
                      <p>{user.role === "student" ? "طالب" : user.role}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Courses Section */}
          {activeSection === "courses" && (
            <div className="profil-courses-section">
              <Dashbord
                dashbordData={dashbordData}
                section={activeSection}
                userCourses={userCourses}
                allCourses={allCourses}
                loading={loading}
                user={user}
              />
            </div>
          )}
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmModal
        isOpen={showLogoutModal}
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
      />
    </div>
  );
}
export default Profil;
