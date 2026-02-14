import "./CourseDetails.css";
import { useParams, useNavigate } from "react-router-dom";
import { useCurrency } from "../../context/CurrencyContext.jsx";
import { useEffect, useState } from "react";
import { getCourseById } from "../../api/courses.js";
import { useAuth } from "../../context/AuthContext.jsx";

import { FaCheck } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import JoinUs from "../../components/JoinUs/JoinUs.jsx";
import courseImg from "../../../public/courseImg.png";
import TeamBanner from "../../components/team-banner/team-banner.jsx";
import CourseDetailsSkeleton from "../../components/skeletons/CourseDetailsSkeleton";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currency, convertPrice, symbols } = useCurrency();
  const { user, isAuthenticated } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const data = await getCourseById(id);
        setCourse(data);
        setError(null);

        // Check if user is enrolled in this course
        if (isAuthenticated && user?.courses) {
          const isEnrolled = user.courses.some(
            (courseId) =>
              courseId === id ||
              courseId._id === id ||
              courseId.toString() === id
          );

          if (isEnrolled) {
            // User is enrolled, redirect to lessons page
            navigate(`/CardsOfCoursess/${id}`, { replace: true });
            return;
          }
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
    return <CourseDetailsSkeleton />;
  }

  if (error || !course) {
    return <div className="container">{error || "الدورة غير موجودة"}</div>;
  }

  return (
    <>
      <div className="course-details container flex">
        <div className="right-col flex">
          <div className="left-side-header">
            <div className="courseDetails-title">
              <h1>{course.name}</h1>
            </div>

            <div className="courseDetails-description">
              <span className="course-description">{course.description}</span>
            </div>

            <div className="course-info-box">
              <div className="line-one">
                <div className="item">
                  <FaStar className="icon-star" />
                  <span>4.9</span>
                  <span className="Text-color">(المراجعات)</span>
                </div>

                <div className="item">
                  <AiOutlineUsergroupAdd className="icon" />
                  <span>{course.students?.length || 0}+</span>
                  <span className="Text-color">اعضاء</span>
                </div>
              </div>

              <div className="line-two">
                <div className="item">
                  <FaCheck className="icon" />
                  <span className="Text-color">لا حاجة لخبرة سابقة</span>
                </div>

                <div className="item">
                  <FaClock className="icon" />
                  <span className="Text-color">
                    {course.lessons?.length || 0} دروس • بوتيرة ذاتية
                  </span>
                </div>
              </div>
            </div>
          </div>

          {course.overview && (
            <div className="right-side-overview">
              <h2>نظرة عامة على الدورة</h2>

              <div className="overview-container flex">
                {course.overview.whatYouWillLearn && (
                  <div className="what-you-learn">
                    <h3>ما سوف تتعلمه :</h3>
                    <div className="listItems">
                      {course.overview.whatYouWillLearn.map((item, index) => (
                        <p key={index} className="flex">
                          <FaCheck className="icon" /> {item}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {course.overview.whoIsThisFor && (
                  <div className="who-this-course-for">
                    <h3>لمن هذه الدورة؟</h3>
                    <div className="listItems">
                      {course.overview.whoIsThisFor.map((item, index) => (
                        <p key={index} className="flex">
                          <AiOutlineUsergroupAdd className="icon" size={20} />{" "}
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="left-col">
          <div className="course-img">
            <img src={course.image || courseImg} alt="course img" />
          </div>

          <div className="get-course">
            <div className="courseDetails-price flex">
              <p>
                <strong>{symbols[currency]}</strong>
                {convertPrice(parseFloat(course.price) || 0)}
              </p>
            </div>

            <span>الدفع لمرة واحدة</span>

            <a
              href="https://wa.me/905399127498"
              target="_blank"
              rel="noopener noreferrer"
              className="enroll-now flex"
            >
              <button>سجل الآن</button>
            </a>

            {course.whatYouWillGet && course.whatYouWillGet.length > 0 && (
              <div className="what-you-get">
                <h3>ما ستحصل عليه</h3>
                <div className="listItems flex">
                  {course.whatYouWillGet.map((item, index) => (
                    <p key={index} className="flex">
                      <FaArrowLeft className="icon" size={15} /> {item}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="use-coupon flex">
              <h4>استخدم القسيمة</h4>
              <div className="coupon-input flex">
                <input
                  type="text"
                  className="write-coupon"
                  placeholder="أدخل القسيمة"
                />
                <button>استرداد</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="courseDetailsJoinUs">
        <JoinUs />
      </div>
      <TeamBanner text="تم تطوير هذه الصفحة من قبل الطالبتان شيماء ولجين" />
    </>
  );
}
