import Enroled_couresescard from "../Enrolled_Courses/enroled_couresescard";
import courseImg from "../../../../public/course-online-02.jpg"
function Wishlist() {
  const coursesDatas = [
    {
      couresesImg: courseImg,
      id: 1,
      reviewss: 3,
      lessonsNum: 15,
      titles: "دورة Html",
      studentsNum: 54,
      Percentage: 70,
      reviews: 10,
    },
    {
      couresesImg: courseImg,
      id: 2,
      reviewss: 5,
      lessonsNum: 10,
      titles: "دورة Css",
      studentsNum: 44,
      Percentage: 50,
      reviews: 150,
    },
    {
      couresesImg: courseImg,
      id: 3,
      reviewss: 4,
      lessonsNum: 110,
      titles: "دورة Javascript",
      studentsNum: 120,
      Percentage: 21,
      reviews: 11,
    },
  ];

  return (
    <div className="courses-content">
      {coursesDatas.map((course) => (
        <Enroled_couresescard
          key={course.id}
          id={course.id}
          couresesImg={course.couresesImg}
          titles={course.titles}
          reviewss={course.reviewss}
          lessonsNum={course.lessonsNum}
          studentsNum={course.studentsNum}
          Percentage={course.Percentage}
          reviews={course.reviews}
          iconColor="#facc15" // ← هنا السحر
        />
      ))}
    </div>
  );
}

export default Wishlist;
