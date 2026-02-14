import Enroled_couresescard from "../Enrolled_Courses/enroled_couresescard";
import courseImg from "../../../../public/course-online-02.jpg";
import CourseCardSkeleton from "../../skeletons/CourseCardSkeleton";
import "./cursesMain.css";

function Allcuourses({ allCourses = [], user = null, loading = false, onSaveChange }) {
  // Check if user is enrolled in a course
  const isEnrolled = (courseId) => {
    if (!user?.courses || !courseId) return false;
    return user.courses.some(
      (id) =>
        id === courseId || id._id === courseId || id.toString() === courseId
    );
  };

  if (loading) {
    return (
      <div className="courses-content-grid">
        {[1, 2, 3, 4].map((index) => (
          <CourseCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!allCourses || allCourses.length === 0) {
    return (
      <div className="courses-content-empty">
        <p>لا توجد دورات متاحة حالياً</p>
      </div>
    );
  }

  return (
    <div className="courses-content-grid">
      {allCourses.map((course) => {
        const enrolled = isEnrolled(course._id || course.id);
        return (
          <Enroled_couresescard
            key={course._id || course.id}
            id={course._id || course.id}
            couresesImg={course.image || courseImg}
            titles={course.name || course.title}
            reviewss={course.rating || 4}
            lessonsNum={course.lessons?.length || 0}
            studentsNum={course.students?.length || 0}
            Percentage={course.progress || 0}
            reviews={course.reviews || 0}
            isEnrolled={enrolled}
            onSaveChange={onSaveChange}
          />
        );
      })}
    </div>
  );
}

export default Allcuourses;
