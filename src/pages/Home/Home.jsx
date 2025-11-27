import { Link } from "react-router-dom";
import "..//../components/header/header.jsx";
import "../Home/home.css";
import "..//../styles/global.css";
import { FaPlay } from "react-icons/fa";
import CourseCard from "..//../components/courescared/Course3d.jsx";
import PartnerCompanies from "../../components/PartnerCompanies/PartnerCompanies";
import MethodologyS from "../../components/meethodeCreis/meethodecreis.jsx";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Card from "../../components/Card/card.jsx";

function Our_lis({ imgs, our_titel, our_p }) {
  return (
    <div className="our_list">
      <ul>
        <li>
          <div className="liner"></div>
          <div className="our_creis">{imgs}</div>
          <div className="text_our">
            <h2> {our_titel} </h2>
            <p>{our_p}</p>
          </div>
        </li>
      </ul>
    </div>
  );
}
function Home() {
  return (
    <div className="g-home">
      <main className="container flex">
        <div className="main_img">
          <img src="../../../public/Working-at-Office.png" alt="" />
        </div>
        <div className="main_text">
          <p>اصنع تصميمًا مثاليًا</p>
          <h3>
            دعونا نتعلم <span> التصميم 3D </span> بسرعة وبطريقة إبداعية
          </h3>
          <p>
            نقدّم لك مجموعة متنوعة من الدورات التعليمية المصممة لمساعدتك على
            تطوير مهاراتك في البرمجة، التصميم، اللغات، والمزيد. هدفنا هو توفير
            محتوى بسيط، واضح، ومناسب لجميع المستويات—من المبتدئ إلى المتقدم.
          </p>
          <div className="startd_box">
            <div className="learn_more flex">
              <Link className="" to="/">
                تعرف علي مزيد{" "}
              </Link>
              <div className="play">
                <span>
                  <FaPlay className="faplay" />
                </span>
              </div>
            </div>
            <Link className="buttun" to="/">
              <span>البدا</span>
            </Link>
          </div>
        </div>
      </main>
      <div className="container d3-curses ">
        <div className="boxs_tob flex">
          <div className="box_text">
            <h5>ماذا نقدمه</h5>
            <h3>
              نحن نقدم لك دورة <span> تصميم 3D</span>
            </h3>
            <p>
              {" "}
              هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال.
            </p>
            <button>اقرا المزيد</button>
          </div>
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس جافا سكريبت"
            imgSrc="/icon-1.png"
          />
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس React"
            imgSrc="/icon-2.png"
          />
        </div>
        <div className="boxs_tob flex">
          <CourseCard
            className=""
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس جافا سكريبت"
            imgSrc="/icon-3.png"
          />
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس React"
            imgSrc="/icon-6.png"
          />
          <CourseCard
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            title="كورس React"
            imgSrc="/icon-7.png"
          />
          <CourseCard
            title="كورس التصميم 3D"
            description="    هنا تتعلم جميع أساسيات الجافا سكربت بشكل احترافي، مع أفضل المدرسين
              المتخصصين في المجال."
            imgSrc="/icon-5.png"
          />
        </div>
      </div>
      <PartnerCompanies />
      <MethodologyS />
      <SectionTitle
        subTitle="ميزات الدورات"
        mainTitle="أفضل الدورات المتاحة لك"
        description="نوفر لك دورات تعليمية شاملة تساعدك على تطوير مهاراتك بوضوح وسهولة. جميع الدروس مصممة لتناسب مختلف المستويات مع شرح مبسّط وتمارين تطبيقية."
      />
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



      </div>
      <div className="our_working">
        <div className="working_img">
          <img src="/public/Team-Work-WR9ZE5V.png" width={"300px"} alt="" />
        </div>
        <div className="our_container">
          <p>كيف نعمل؟</p>
          <h3>آلية سير العمل</h3>
          <p>
            نقدّم لك طريقة عمل بسيطة وواضحة تساعدك على فهم خطواتنا من البداية
            وحتى النهاية. نحرص على أن تكون كل مرحلة منظمة وسهلة لضمان تجربة سلسة
            وفعّالة للمستخدم.
          </p>
          <Our_lis
            imgs={<img src="/icons/select.png" alt="" />}
            our_titel="اختر دورتك"
            our_p="نقدّم لك مجموعة واسعة من الدورات المصممة بعناية لتناسب جميع المستويات..."
          />

          <Our_lis
            imgs={<img src="/icons/calendar.png" alt="" />}
            our_titel="احجز موعدك"
            our_p="بعد اختيار الدورة، يمكنك حجز موعد بدء التعلم بسهولة..."
          />

          <Our_lis
            imgs={<img src="/icons/payment.png" alt="" />}
            our_titel="أكمل عملية الشراء"
            our_p="قم بإتمام عملية التسجيل والدفع بخطوات بسيطة وسريعة..."
          />

          <Our_lis
            imgs={<img src="/icons/play.png" alt="" />}
            our_titel="ابدأ رحلتك وتعلم"
            our_p="ابدأ الآن رحلتك التعليمية معنا! ستتمكن من الوصول إلى الدروس..."
          />
        </div>
      </div>
    </div>
  );
}
export default Home;
