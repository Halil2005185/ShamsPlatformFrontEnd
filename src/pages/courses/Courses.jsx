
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
            
     {/* <div className="pageMainTitle"><section className="coursesMainSection">
      <div className="coursesSectionTitle">
        <h1>الدورات</h1>
        <p>كل الدورات المتاحة في المنصة</p>
      </div>
      {/* <div className="heroImage">
        <img src="/courses-heroImage.png" alt="الدورات" />
      </div>
    </section>
</div> */}

 
   {/*section title  component*/}
       <SectionTitle
        subTitle="ميزات الدورات"
        mainTitle="أفضل الدورات المتاحة لك"
        description="نوفر لك دورات تعليمية شاملة تساعدك على تطوير مهاراتك بوضوح وسهولة. جميع الدروس مصممة لتناسب مختلف المستويات مع شرح مبسّط وتمارين تطبيقية."
      />
         {/*cards component */}
      <div className="cards">
      <Card
        imageSrc="/courses-image3.jpg"
        price="72.00"
        rating={4}
        title="كرت الدورات"
        description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
        link="/courses/1"
      />
      <Card
        imageSrc="/courses-image2.jpg"
        price="72.00"
        rating={4}
        title="كرت الدورات"
        description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
        link="/courses/1"
      />
      <Card
       imageSrc="/courses-image1.jpg"
        price="72.00"
        rating={4}
        title="كرت الدورات"
        description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
        link="/courses/1"
      />

      <Card
       imageSrc="/courses-image4.jpg"
        price="72.00"
        rating={4}
        title="كرت الدورات"
        description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
        link="/courses/1"
      />
      <Card
       imageSrc="/courses-image5.jpg"
        price="72.00"
        rating={4}
        title="كرت الدورات"
        description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
        link="/courses/1"
      />
      <Card
       imageSrc="/courses-image6.jpg"
        price="72.00"
        rating={4}
        title="كرت الدورات"
        description="لوريم إيبسوم نص تجريبي لتجربة الكرت."
        link="/courses/1"
      />
      </div>
          {/*Subscribe component */}
      <Subscribe/>
    </main>
  );
}
