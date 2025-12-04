import "./courses.css";
import "../../styles/global.css";
import PageMainTitle from "../../components/PageMainTitle/PageMainTitle"
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Subscribe from "../../components/Subscribe/Subscribe.jsx";
import Card from "../../components/Card/card.jsx";
export default function Courses() {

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
        {courses.map((item, index) => (
          <Card
            imageSrc={item.imageSrc}
            price={item.price}
            rating={4}
            title={item.title}
            description={item.description}
            link={item.link}
          />
        ))}
      </div>
      {/*Subscribe component */}
      <Subscribe />
    </main>
  );
}