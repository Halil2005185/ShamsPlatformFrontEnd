import PageMainTitle from "../../components/PagemainTitle/PageMainTitle.jsx";
import SectionTitle from "../../components/SectionTitle/SectionTitle";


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
    </main>
  );
}
