function UserInfoCard({
  bannerImg, // صورة البانر الخلفية
  profileImg, // صورة المستخدم
  fullName, // اسم المستخدم
  coursesNum, // عدد الكورسات
  certNum, // عدد الشهادات
  courseIcon, // أيقونة الكورسات
  certIcon, // أيقونة الشهادات
}) {
  return (
    <div className="user-card">
      <div className="user-box">
        <div className="banner">
          <img className="avatar" src={profileImg} alt={fullName} />
        </div>
        <div className="user-info">
          <h2 className="username">{fullName}</h2>

          <div className="stats">
            <span className="stat-item">
              الدورات {coursesNum} {courseIcon}
            </span>

            <span className="stat-item">
              الشهادات {certNum} {certIcon}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserInfoCard;
