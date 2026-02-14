import "./Skeleton.css";

function CourseCardSkeleton() {
  return (
    <div className="skeleton-course-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-title"></div>
        <div className="skeleton-text"></div>
        <div className="skeleton-meta">
          <div className="skeleton-badge"></div>
          <div className="skeleton-badge"></div>
        </div>
      </div>
    </div>
  );
}

export default CourseCardSkeleton;
