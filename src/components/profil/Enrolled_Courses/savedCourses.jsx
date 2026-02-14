import { useState, useEffect } from "react";
import Enroled_couresescard from "./enroled_couresescard";
import courseImg from "../../../../public/course-online-02.jpg";
import CourseCardSkeleton from "../../skeletons/CourseCardSkeleton";
import { getSavedCourses } from "../../../utils/savedCourses";
import { getCourses } from "../../../api/courses";
import "./cursesMain.css";

function SavedCourses({ user = null, loading = false }) {
  const [savedCourses, setSavedCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // Check if user is enrolled in a course
  const isEnrolled = (courseId) => {
    if (!user?.courses || !courseId) return false;
    return user.courses.some(
      (id) =>
        id === courseId || id._id === courseId || id.toString() === courseId
    );
  };

  // Load saved courses
  useEffect(() => {
    const loadSavedCourses = async () => {
      try {
        setCoursesLoading(true);
        const savedIds = getSavedCourses();

        if (savedIds.length === 0) {
          setSavedCourses([]);
          setCoursesLoading(false);
          return;
        }

        // Fetch all courses
        const allCoursesData = await getCourses();

        // Filter to only saved courses
        const saved = allCoursesData.filter((course) =>
          savedIds.includes(course._id || course.id)
        );
        setSavedCourses(saved);
      } catch (error) {
        console.error("Error loading saved courses:", error);
        setSavedCourses([]);
      } finally {
        setCoursesLoading(false);
      }
    };

    loadSavedCourses();
  }, [refreshKey]);

  // Handle save change callback
  const handleSaveChange = (courseId, isSaved) => {
    if (!isSaved) {
      // Course was unsaved, remove from list
      setSavedCourses((prev) =>
        prev.filter((course) => (course._id || course.id) !== courseId)
      );
      // Trigger refresh to update the list
      setRefreshKey((prev) => prev + 1);
    }
  };

  if (loading || coursesLoading) {
    return (
      <div className="courses-content-grid">
        {[1, 2, 3, 4].map((index) => (
          <CourseCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!savedCourses || savedCourses.length === 0) {
    return (
      <div className="courses-content-empty">
        <p>لا توجد دورات محفوظة حالياً</p>
      </div>
    );
  }

  return (
    <div className="courses-content-grid">
      {savedCourses.map((course) => {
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
            onSaveChange={handleSaveChange}
          />
        );
      })}
    </div>
  );
}

export default SavedCourses;
