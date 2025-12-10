import { useState } from "react";
import { FiBookmark } from "react-icons/fi";

export default function BookmarkBtn() {
  const [saved, setSaved] = useState(false);

  return (
    <div 
      onClick={() => setSaved(!saved)} 
      style={{ 
        cursor: "pointer",
        transition: "transform 0.15s ease"
      }}
      onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.85)"}
      onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
    >
      <FiBookmark 
        size={24}
        color={saved ? "#facc15" : "#555"} 
      />
    </div>
  );
}
