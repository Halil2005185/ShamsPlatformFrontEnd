import "./Skeleton.css";

function ProfileSkeleton() {
  return (
    <div className="skeleton-profile">
      <div className="skeleton-profile-header">
        <div className="skeleton-profile-image"></div>
        <div className="skeleton-profile-info">
          <div className="skeleton-profile-name"></div>
          <div className="skeleton-profile-stats">
            <div className="skeleton-stat"></div>
            <div className="skeleton-stat"></div>
          </div>
        </div>
      </div>
      <div className="skeleton-profile-content">
        <div className="skeleton-sidebar">
          <div className="skeleton-menu-item"></div>
          <div className="skeleton-menu-item"></div>
          <div className="skeleton-menu-item"></div>
        </div>
        <div className="skeleton-main-content">
          <div className="skeleton-course-grid">
            <div className="skeleton-course-card"></div>
            <div className="skeleton-course-card"></div>
            <div className="skeleton-course-card"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileSkeleton;
