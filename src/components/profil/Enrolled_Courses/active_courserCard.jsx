import Enroled_couresescard from "../Enrolled_Courses/enroled_couresescard";
import courseImg from "../../../../public/course-online-02.jpg";
import CourseCardSkeleton from "../../skeletons/CourseCardSkeleton";

function Ativcardcard({ userCourses = [], loading = false, onSaveChange }) {
  if (loading) {
    return (
      <div className="courses-content">
        {[1, 2, 3].map((index) => (
          <CourseCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!userCourses || userCourses.length === 0) {
    return (
      <div
        className="courses-content"
        style={{ textAlign: "center", padding: "20px" }}
      >
        <p>لا توجد دورات نشطة حالياً</p>
      </div>
    );
  }

  return (
    <div className="courses-content">
      {userCourses.map((course) => (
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
          onSaveChange={onSaveChange}
        />
      ))}
    </div>
  );
}
export default Ativcardcard;
