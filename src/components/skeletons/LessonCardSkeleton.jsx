import "./Skeleton.css";

function LessonCardSkeleton() {
  return (
    <div className="skeleton-lesson-card">
      <div className="skeleton-lesson-header">
        <div className="skeleton-lesson-number"></div>
        <div className="skeleton-lesson-content">
          <div className="skeleton-lesson-title"></div>
          <div className="skeleton-lesson-meta"></div>
        </div>
        <div className="skeleton-lesson-arrow"></div>
      </div>
    </div>
  );
}

export default LessonCardSkeleton;
