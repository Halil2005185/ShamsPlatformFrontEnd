import "./Skeleton.css";

function CourseDetailsSkeleton() {
  return (
    <div className="skeleton-course-details container flex">
      <div className="skeleton-left-col">
        <div className="skeleton-title-large"></div>
        <div className="skeleton-description"></div>
        <div className="skeleton-description short"></div>
        <div className="skeleton-info-box">
          <div className="skeleton-info-item"></div>
          <div className="skeleton-info-item"></div>
          <div className="skeleton-info-item"></div>
          <div className="skeleton-info-item"></div>
        </div>
        <div className="skeleton-overview">
          <div className="skeleton-section-title"></div>
          <div className="skeleton-list">
            <div className="skeleton-list-item"></div>
            <div className="skeleton-list-item"></div>
            <div className="skeleton-list-item"></div>
          </div>
        </div>
      </div>
      <div className="skeleton-right-col">
        <div className="skeleton-course-image"></div>
        <div className="skeleton-price-box">
          <div className="skeleton-price"></div>
          <div className="skeleton-button"></div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailsSkeleton;
