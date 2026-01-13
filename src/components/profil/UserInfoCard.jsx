function UserInfoCard({
  profileImg, // صورة المستخدم
  fullName, // اسم المستخدم
  coursesNum, // عدد الكورسات
  courseIcon, // أيقونة الكورسات
  Courses,
  profileImgST,
  fullNameST,
}) {
  return (
    <div className="user-card">
      <div className="user-box">
        <div className="banner">
          <img className="avatar" src={profileImg} alt={fullName} />
        </div>
        <div className="bannerST">
          <img className="avatarST" src={profileImgST} alt={fullNameST} />
        </div>
        <div className="user-info">
          <h2 className="username">{fullName}</h2>

          <div className="stats">
            <span className="stat-item">
              {Courses} {coursesNum} {courseIcon}
            </span>

 
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserInfoCard;
