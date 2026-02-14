// Utility functions for managing saved courses in localStorage

const SAVED_COURSES_KEY = "savedCourses";

// Get all saved course IDs
export const getSavedCourses = () => {
  try {
    const saved = localStorage.getItem(SAVED_COURSES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error getting saved courses:", error);
    return [];
  }
};

// Save a course
export const saveCourse = (courseId) => {
  try {
    const saved = getSavedCourses();
    if (!saved.includes(courseId)) {
      saved.push(courseId);
      localStorage.setItem(SAVED_COURSES_KEY, JSON.stringify(saved));
    }
    return saved;
  } catch (error) {
    console.error("Error saving course:", error);
    return getSavedCourses();
  }
};

// Unsave a course
export const unsaveCourse = (courseId) => {
  try {
    const saved = getSavedCourses();
    const filtered = saved.filter((id) => id !== courseId);
    localStorage.setItem(SAVED_COURSES_KEY, JSON.stringify(filtered));
    return filtered;
  } catch (error) {
    console.error("Error unsaving course:", error);
    return getSavedCourses();
  }
};

// Check if a course is saved
export const isCourseSaved = (courseId) => {
  const saved = getSavedCourses();
  return saved.includes(courseId);
};

// Toggle save/unsave
export const toggleSaveCourse = (courseId) => {
  if (isCourseSaved(courseId)) {
    return unsaveCourse(courseId);
  } else {
    return saveCourse(courseId);
  }
};
