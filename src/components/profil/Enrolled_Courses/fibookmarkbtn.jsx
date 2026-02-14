import { useState, useEffect } from "react";
import { FiBookmark } from "react-icons/fi";
import { isCourseSaved, toggleSaveCourse } from "../../../utils/savedCourses";

function BookmarkBtn({ fixedColor, courseId, onSaveChange }) {
  const [saved, setSaved] = useState(false);

  // Load saved state from localStorage
  useEffect(() => {
    if (courseId) {
      setSaved(isCourseSaved(courseId));
    }
  }, [courseId]);

  // إذا أعطينا fixedColor → نستخدمه، وإلا اللون يعتمد على saved
  const color = fixedColor || (saved ? "#facc15" : "#555");

  // الدالة عند الضغط
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!fixedColor && courseId) {
      const newSavedState = !saved;
      toggleSaveCourse(courseId);
      setSaved(newSavedState);
      
      // Notify parent component if callback provided
      if (onSaveChange) {
        onSaveChange(courseId, newSavedState);
      }
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{ cursor: fixedColor ? "default" : "pointer" }}
    >
      <FiBookmark size={24} color={color} fill={saved ? color : "none"} />
    </div>
  );
}

export default BookmarkBtn;
