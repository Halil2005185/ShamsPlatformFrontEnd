import { useState, useEffect } from "react";
import "../../styles/global.css";
import "./CardsOfCoursess.css";
import { useParams, useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";
import CoursesHeroSection from "../../components/coursesHeroSection/coursesHeroSection.jsx";
import TeamBanner from "../../components/team-banner/team-banner.jsx";
import { getCourseById } from "../../api/courses.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { getBunnyVideoUrl } from "../../utils/bunnyVideo.js";
import LessonCardSkeleton from "../../components/skeletons/LessonCardSkeleton";
// import sep1 from "../../../public/sep1.webp"

export default function CardsOfCoursess() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //for playing video  icon-down
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const data = await getCourseById(id);
        setCourse(data);
        setError(null);

        // Check if user is enrolled
        if (isAuthenticated && user?.courses) {
          const isEnrolled = user.courses.some(
            (courseId) =>
              courseId === id ||
              courseId._id === id ||
              courseId.toString() === id
          );

          if (!isEnrolled) {
            // User is not enrolled, redirect to course details
            navigate(`/courses/${id}`, { replace: true });
            return;
          }
        } else {
          // Not authenticated, redirect to course details
          navigate(`/courses/${id}`, { replace: true });
          return;
        }
      } catch (err) {
        console.error("Failed to fetch course:", err);
        setError("فشل في تحميل بيانات الدورة");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCourse();
    }
  }, [id, isAuthenticated, user, navigate]);

  if (loading) {
    return (
      <section className="course-content">
        <div className="abstruct-design">
          <div className="skeleton-hero">
            <div className="skeleton-hero-image"></div>
            <div className="skeleton-hero-title"></div>
            <div className="skeleton-hero-description"></div>
          </div>
        </div>
        <div className="timeline-container flex">
          <div className="cards-column container flex">
            <div className="rightCol flex">
              <div className="timeline right-timeline"></div>
              {[1, 2, 3, 4, 5].map((index) => (
                <LessonCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !course) {
    return (
      <div
        className="container"
        style={{ textAlign: "center", padding: "50px" }}
      >
        {error || "الدورة غير موجودة"}
      </div>
    );
  }

  // Get lessons from course data
  const lessons = course.lessons || [];

  return (
    <section className="course-content">
      <div className="abstruct-design">
        <CoursesHeroSection
          image={course.image || "/myCoursePageheroImg.png"}
          title={course.name || "لوحة التعلم"}
          description={
            course.description || "هنا تجد جميع دروسك وواجباتك وكل ما تحتاجه"
          }
          buttonText="ارسل رسالة الان"
          buttonLink="https://wa.me/905399127498"
          subtext="نحن جاهزون لنتواصل معك دائماً"
          imageClass="cards-images"
        />
      </div>

      <div className="timeline-container flex">
        <div className="cards-column container flex">
          <div className="rightCol flex">
            <div className="timeline right-timeline"></div>
            {lessons.length > 0 ? (
              lessons.map((lesson, index) => (
                <div
                  className={`video-card flex ${
                    activeCard === index ? "open" : ""
                  }`}
                  key={lesson._id || lesson.id || index}
                  onClick={() =>
                    setActiveCard(activeCard === index ? null : index)
                  }
                >
                  {/* <div className="card-marker">
              {activeCard === index ? <FaAngleDown className="icon-down"/> : <FaAngleUp className="icon-down"/>}
              </div> */}

                  <div className="video-informations flex">
                    <div className="text flex">
                      <div className="videoNumber">
                        <p>{index + 1} -</p>
                      </div>
                      <div className="card-img"></div>
                      <div className="card-text">
                        <h3>
                          {lesson.name || lesson.title || `الدرس ${index + 1}`}
                        </h3>
                        <p>
                          {lesson.duration || lesson.time || "غير محدد"} -{" "}
                          {lesson.type || "درس"}
                        </p>
                        {lesson.teacher && <span>{lesson.teacher}</span>}
                      </div>
                    </div>

                    <div className="progress-container flex">
                      {/*
                    <div className="compelted flex">
                      <div className="video-timeline">
                        <div
                          className="video-timeline-progress"
                          style={{ width: `${progresses[index]}%` }}
                        ></div>
                      </div>
                      <span className="card-progress">
                        {progresses[index]}%
                      </span>
                    </div
*/}
                      <div className="card-marker flex">
                        {activeCard === index ? (
                          <FaAngleDown className="icon-down" />
                        ) : (
                          <FaAngleUp className="icon-down" />
                        )}
                      </div>
                    </div>
                  </div>

                  {activeCard === index && (
                    <>
                      <div
                        className={`video-container ${
                          activeCard === index ? "open" : ""
                        }`}
                      >
                        {/* <video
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
                    ></video> */}
                        <div
                          style={{
                            width: "100%",
                          }}
                        >
                          {(() => {
                            // Get video ID from lesson.videoUrl (should be the Bunny.net video ID)
                            const videoId = lesson.videoUrl || lesson.url;

                            if (!videoId) {
                              return (
                                <div
                                  style={{
                                    width: "100%",
                                    minHeight: "500px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "var(--color-bg-dark)",
                                    color: "var(--color-text-muted)",
                                  }}
                                >
                                  <p>لا يوجد فيديو متاح لهذا الدرس</p>
                                </div>
                              );
                            }

                            // Generate Bunny.net embed URL
                            const bunnyVideoUrl = getBunnyVideoUrl(videoId);

                            if (!bunnyVideoUrl) {
                              return (
                                <div
                                  style={{
                                    width: "100%",
                                    minHeight: "500px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "var(--color-bg-dark)",
                                    color: "var(--color-text-muted)",
                                  }}
                                >
                                  <p>
                                    خطأ في تحميل الفيديو. يرجى التحقق من إعدادات
                                    Bunny.net
                                  </p>
                                </div>
                              );
                            }

                            return (
                              <iframe
                                style={{
                                  width: "100%",
                                  minHeight: "500px",
                                  border: "none",
                                  borderRadius: "8px",
                                }}
                                src={bunnyVideoUrl}
                                loading="lazy"
                                allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;"
                                allowFullScreen={true}
                                title={`Lesson Video - ${
                                  lesson.name || lesson.title || "Video"
                                }`}
                              ></iframe>
                            );
                          })()}
                        </div>
                      </div>

                      {lesson.homework && (
                        <div className="homework-container">
                          <h3 className="homework-title flex">
                            <FaPlus />
                            واجب منزلي
                          </h3>
                          <p className="homework-explanation">
                            {lesson.homework}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px",
                  color: "var(--color-text-muted)",
                }}
              >
                <p>لا توجد دروس متاحة حالياً</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <TeamBanner
        text="تم تطوير هذه الصفحة من قبل الطالبتان لجين وشيماء"
        TeamClass="Container-team-son"
      />
    </section>
  );
}
