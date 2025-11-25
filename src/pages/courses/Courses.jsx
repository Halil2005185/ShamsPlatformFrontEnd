
import "./courses.css";
import "../../styles/global.css";

import PageMainTitle from "../../components/PagemainTitle/PageMainTitle.jsx";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Card from "../../components/Card/card.jsx";
export default function Courses() {
  return (
    <main className="coursesPage">
      <PageMainTitle
        title="الدورات"
        description="كل الدورات المتاحة في المنصة"
      />

       <SectionTitle
        subTitle="ميزات الدورات"
        mainTitle="أفضل الدورات المتاحة لك"
        description="نوفر لك دورات تعليمية شاملة تساعدك على تطوير مهاراتك بوضوح وسهولة. جميع الدروس مصممة لتناسب مختلف المستويات مع شرح مبسّط وتمارين تطبيقية."
      />
      <div className="cards">
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      </div>
    </main>
  );
}
