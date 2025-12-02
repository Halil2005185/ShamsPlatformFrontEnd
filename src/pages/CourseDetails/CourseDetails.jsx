import "./CourseDetails.css";
import { useParams } from "react-router-dom"
export default function CourseDetails() {
  let {id} = useParams();

let courses ={
html:{
    title: "دورة HTML",
    description: "تعلم أساسيات بناء صفحات الويب باستخدام HTML.",
    image: "/courses-image3.jpg"
},
css:{
    title: "دورة CSS",
    description: "تعلم تنسيق صفحات الويب باستخدام CSS.",
    image: "/courses-image2.jpg"
},
js:{
    title: "دورة JavaScript",
    description: "تعلم برمجة صفحات الويب باستخدام JavaScript.",
    image: "/courses-image1.jpg"
}};

let course = courses[id]
  if (!course){
    return <p>الكورس غير موجود</p>
}

return(
    <div className="course-details">
         <img src="/shared-course-image.jpg" alt="صورة ثابتة" className="fixed-image" />
      <h1>{course.title}</h1>
      <p>{course.description}</p>
    </div>
  );
}
