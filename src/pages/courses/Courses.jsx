import "./courses.css";
import "../../styles/global.css";
import PageMainTitle from "../../components/PageMainTitle/PageMainTitle"
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Subscribe from "../../components/Subscribe/Subscribe.jsx";
import Card from "../../components/Card/card.jsx";
<<<<<<< HEAD
export default function Courses() {
=======
import { useEffect } from "react";

export default function Courses() {
  //ScrollToTOp
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, []);

  const courses = [
    {
      imageSrc: "/courses-image3.jpg",
      price: "72.00",
      rating: 4,
      title: "HTML",
      description: "تعلم أساسيات بناء صفحات الويب باستخدام HTML من خلال خطوات عملية. تبدأ الدورة بشرح العناصر الدلالية وتنظيم هيكل الصفحة، ثم ستقوم ببناء صفحات كاملة مع النماذج والجداول والوسائط.",
      link: "/courses/html",
    },
    {
      imageSrc: "/courses-image2.jpg",
      price: "72.00",
      rating: 4,
      title: "CSS",
      description: "أضف الجمال والتنسيق إلى صفحاتك باستخدام CSS الحديثة بأسلوب عملي وممتع. تبدأ الدورة بأساسيات التنسيق والألوان، ثم تتقدم إلى تقنيات متقدمة مثل Flexbox وGrid وتصميم الصفحات المتجاوبة.",
      link: "/courses/css",
    },
    
    {
      imageSrc: "/courses-image1.jpg",
      price: "72.00",
      rating: 4,
      title: "JavaScript",
      description: "حوّل صفحاتك من ساكنة إلى تفاعلية باستخدام JavaScript بطريقة عملية ومباشرة. تبدأ الدورة بالأساسيات مثل المتغيرات والدوال، ثم تتعلم التحكم في DOM والأحداث، والعمل مع البيانات عبر Fetch وPromises. ستطبق كل مفهوم في مشاريع صغيرة، لتتمكن بنهاية الدورة من بناء صفحات ديناميكية وتفاعلية بشكل كامل.",
      link: "/courses/javascript",
    },
    {
      imageSrc: "/courses-image4.jpg",
      price: "72.00",
      rating: 4,
      title: "C#",
      description: "تعلم لغة C# لبناء تطبيقات قوية ومتعددة الاستخدامات عبر منهج عملي متدرج. تبدأ الدورة بأساسيات اللغة، ثم تنتقل إلى مفاهيم البرمجة الكائنية OOP وإدارة البيانات باستخدام LINQ. ستعمل على مشاريع تطبيقية تشمل أدوات Console وتطبيقات سطح المكتب، مع تعلم كيفية كتابة كود منظم وقابل للتوسع بطريقة احترافية.",
      link: "/courses/csharp",
    },
    {
      imageSrc: "/courses-image5.jpg",
      price: "72.00",
      rating: 4,
      title: "Figma",
      description: "صمّم واجهات مستخدم احترافية خطوة بخطوة باستخدام Figma. نبدأ بتعلم الأدوات الأساسية ثم ننتقل إلى بناء مكونات وأطر عمل قابلة لإعادة الاستخدام.",
      link: "/courses/figma",
    },
    {
      imageSrc: "/courses-image6.jpg",
      price: "72.00",
      rating: 4,
      title: "Mechanics",
      description: "افهم كيف تتحرك الأجسام وتتوازن القوى عبر الميكانيك الكلاسيكي بطريقة منهجية وعملية. تبدأ الدورة بالأساسيات مثل السكونيات، ثم تنتقل إلى الديناميكيات وقوانين الحركة والدوران. ",
      link: "/courses/mechanics",
    },
  ];
>>>>>>> 52012f46ebbc76fc3ae61da3af0cf3cf9a2af6e2

  return (
    <main className="coursesPage">
      {/*page main title */}

      <PageMainTitle
        title=" الدورات"
        description="كل الدورات المتاحة في المنصة"
      />

      {/*section title  component*/}
      <SectionTitle
        subTitle="ميزات الدورات"
        mainTitle="أفضل الدورات المتاحة لك"
        description="نوفر لك دورات تعليمية شاملة تساعدك على تطوير مهاراتك بوضوح وسهولة. جميع الدروس مصممة لتناسب مختلف المستويات مع شرح مبسّط وتمارين تطبيقية."
      />
      {/*cards component */}
      <div className="cards">
        {/* <Card
          imageSrc="/courses-image3.jpg"
          price="72.00"
          rating={4}
          title="HTML"
          description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
          link="/courses/html"
        />
        <Card
          imageSrc="/courses-image2.jpg"
          price="72.00"
          rating={4}
          title="CSS"
          description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
          link="/courses/css"
        />
        <Card
          imageSrc="/courses-image1.jpg"
          price="72.00"
          rating={4}
          title="javascript"
          description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
          link="/courses/javascript"
        />

        <Card
          imageSrc="/courses-image4.jpg"
          price="72.00"
          rating={4}
          title="csharp"
          description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
          link="/courses/csharp"
        />
        <Card
          imageSrc="/courses-image5.jpg"
          price="72.00"
          rating={4}
          title= "physics"
          description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
          link="/courses/physics"
        />
        <Card
          imageSrc="/courses-image6.jpg"
          price="72.00"
          rating={4}
          title= "mechanics"
          description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
          link="/courses/mechanics"
        /> */}
        {courses.map((item, index) =>(
          <Card
          imageSrc={item.imageSrc}
          price={item.price}
          rating={4}
          title= {item.title}
          description= {item.description}
          link= {item.link}
        /> 
        ))}
      </div>
      {/*Subscribe component */}
      <Subscribe />
    </main>
  );
}