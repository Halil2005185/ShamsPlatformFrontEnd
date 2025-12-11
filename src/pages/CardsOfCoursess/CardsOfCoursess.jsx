import { useState } from "react";
import "../../styles/global.css";
import "./CardsOfCoursess.css";
import { useParams } from "react-router-dom";

export default function CardsOfCoursess() {
  const { id } = useParams();

  //for playing video
  const [activeCard, setActiveCard] = useState(null);

  //  بيانات الدورات
  const CoursesLessons = {
    1: {
      title: "لوحة تعلم JavaScript",
      description: "هنا تجد جميع دروسك وواجباتك وكل ما تحتاجه لتعلم JavaScript",
      lessons: [
        { name: "درس المتغيرات", time: "20 دقيقة", type: "تحليل", teacher: "الأستاذ علي" },
        { name: "حلقة التكرار", time: "40 دقيقة", type: "تدريب", teacher: "الأستاذ علي" },
        { name: "دوال JavaScript", time: "30 دقيقة", type: "مشروع صغير", teacher: "الأستاذ علي" }
      ],
      url: "https://yourserver.com/videos/lesson2.mp4",
    },

    2: {
      title: "لوحة تعلم CSS",
      description: "هنا تجد جميع دروسك وواجباتك وكل ما تحتاجه لتعلم CSS",
      lessons: [
        { name: "تنسيق النصوص", time: "10 دقائق", type: "شرح", teacher: "الأستاذ علي" },
        { name: "تصميم الأزرار", time: "15 دقيقة", type: "مشروع صغير", teacher: "الأستاذ علي" },
        { name: "Flexbox & Grid", time: "35 دقيقة", type: "تدريب", teacher: "الأستاذ علي" }
      ],
      url: "https://yourserver.com/videos/lesson1.mp4",
      
    },

    3: {
      title: "لوحة تعلم HTML",
      description:"هنا تجد جميع دروسك وواجباتك وكل ما تحتاجه لتعلم HTML",
      lessons: [
        { name: "الفقرات والعناوين", time: "10 دقائق", type: "شرح", teacher: "الأستاذ علي" },
        { name: "النماذج Forms", time: "25 دقيقة", type: "تطبيق عملي", teacher: "الأستاذ علي" },
        { name: "الجداول Tables", time: "20 دقيقة", type: "شرح", teacher: "الأستاذ علي" }
      ],
      url: "https://yourserver.com/lesson1.mp4",

    }
  };

  const course = CoursesLessons[id];

  const initialProgress = {};

  course.lessons.forEach((_, index) => {
    initialProgress[index] = 2;
  });

  const [progresses, setProgresses] = useState(initialProgress);



  return (
    <section className="course-content">
      <div className="Course-definition">
        <h1>{course.title}</h1>
        <p>{course.description}</p>
      </div>

      {/* الحاوية الأساسية للكروت والخط + الصورة */}
      <div className="timeline-container">
        <img className="side-image"
         src="/CardsCoursessImg.png"
         alt="course preview" />

        <div className="timeline"></div>

        <div className="cards-column" style={{border: "1px solid red"}}>
          {course.lessons.map((lesson, index) => (
            <div 
              className={`video-card flex ${activeCard === index ? "open" : ""}`} 
              key={index}
              onClick={() => setActiveCard(activeCard === index ? null : index)}
            >
              <div className="video-informations flex">
                <div className="text flex">
                  <div className="videoNumber">
                    <p>{index + 1} -</p>
                  </div>
                  <div className="card-img"></div>
          
                  <div className="card-text">
                    <h3>{lesson.name}</h3>
                    <p>{lesson.time} - {lesson.type}</p>
                    <span>{lesson.teacher}</span>
                  </div>
                </div>

                <div className="video-timeline">
                  <div 
                    className="video-timeline-progress" 
                    style={{ width: `${progresses[index]}%` }}
                  ></div>
                </div>
              </div>

              {/* يظهر الفيديو فقط للكارد المفتوح */}
              {activeCard === index && (
                <div className={`video-container ${activeCard === index ? "open" : ""}`}>
                  <video 
                    controls 
                    src={course.url}
                    onTimeUpdate={(e) => {
                      const current = e.target.currentTime;
                      const duration = e.target.duration;
                      if (duration > 0) {
                        const percent = (current / duration) * 100;
                        setProgresses((prev) => ({
                          ...prev,
                          [index]: percent
                        }));
                      }
                    }}
                  ></video>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}