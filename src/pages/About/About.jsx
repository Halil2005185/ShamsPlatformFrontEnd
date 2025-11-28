import "./About.css";
import "../../styles/global.css";

import PartnerCompanies from "../../components/PartnerCompanies/PartnerCompanies"
import PageMainTitle from "../../components/PagemainTitle/PageMainTitle";
import MeethodsCries from "../../components/meethodeCreis/meethodecreis";
import Subscribe from "../../components/Subscribe/Subscribe";
import About3dDesignCard from "../../components/About3dDesignCard/About3dDesignCard"
import GroupMemberCard from "../../components/Team/GroupMemberCard"


import aboutMadesign from "../../../public/aboutMadesign.png";
import whatWedo1 from "../../../public/whatWedo1.png";
import whatWedo2 from "../../../public/whatWedo2.png";
import whatWedo3 from "../../../public/whatWedo3.png";
import img from "../../../public/handsome-guy.jpg"

import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";


function PricingCard({ title, price, features }) {
  // Split price and period for styling
  const [amount, period] = price.split("/");

  return (
    <div className="pricingCard flex">
      <h3 className="pricingtitle">{title}</h3>

      <p className="pricingPrice">
        <span className="priceAmount">{amount}</span>
        <span className="pricePeriod">/{period}</span>
      </p>

      <hr />
      <ul className="flex">
        {features.map((item, index) => (
          <li key={index} className="flex">
            <FaAngleLeft className="angleIcon" />
            {item}
          </li>
        ))}
      </ul>

      <button className="pricingBtn">اشتري الآن</button>
    </div>
  );
}

function About() {

    const GroubMb = [
        { id: 2, img: img, title: "Arwa", text: "software Eng" },
        { id: 5, img: img, title: "Lujain", text: "software Eng" },
        { id: 6, img: img, title: "sheyma", text: "software Eng" },
        { id: 7, img: img, title: "maha", text: "software Eng" },
  ];

  return (
    <>
      <PageMainTitle
        title=" معلومات عنا"
        description=" الصفحة الرئيسية. نبذه عنه"
      />
      <section className="container madisignSection flex">
        <div className="sectionimg">
          <img src={aboutMadesign} alt="about Madesign img" />
        </div>
        <div className="sectionContent">
          <div className="smallTitle">
            <span>حول ماديزاين</span>
          </div>
          <div className="sectionMainTitle">
            <h2>نحن نعمل في مجال الرسوم المتحركة والتصميم ثلاثي الأبعاد</h2>
          </div>
          <div className="sectionDescription">
            <p>
              لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing إيليت. إينيان
              كومودو ليجولا 
            </p>
          </div>
          <div className="progressItem">
            <div className="label">
              <span>وظائف عن بُعد</span>
              <span>٨٠٪</span>
            </div>
            <div className="progressBar">
              <div className="progress progress1"></div>
            </div>
          </div>

          <div className="progressItem">
            <div className="label">
              <span>التصميم والرسوم المتحركة</span>
              <span>٩٢٪</span>
            </div>
            <div className="progressBar">
              <div className="progress progress2"></div>
            </div>
          </div>

          <div className="progressItem">
            <div className="label">
              <span>طالب ناجح</span>
              <span>٧٤٪</span>
            </div>
            <div className="progressBar">
              <div className="progress progress3"></div>
            </div>
          </div>

          <button className="readMoreBtn">اقرأ المزيد</button>
        </div>
      </section>

      <section className="container whyChooseUs flex">
        <div className="smallTitle">
          <span>ماذا نفعل</span>
        </div>
        <div className="sectionMainTitle">
          <h2>لماذا يجب عليك استخدام خدمتنا؟</h2>
        </div>
        <div className="sectionDescription">
          <p>الأخذ التجارية تحت في. ثم عدد هنا؟ لإنعدام الأبرياء, لفرنسا لمحاكم كل دنو. كل فاتّبع الشمال للسيطرة دار, ثم أصقاع وبريطانيا به،, مع كنقطة بالعمل دون. حدى قتيل، الشطر الأسيوي من</p>
        </div>

        <div className="sectionCards flex container">

            <div className="cardContainer flex">
              <div className="cardImg">
                  <img src={whatWedo1} alt="who are we card img" />
              </div>
              <div className="cardFeatureName">
                <h2>من نحن</h2>
              </div>
              <div className="cardSub">
                <p>لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor.</p>
              </div>
              <div className="readMoreLink flex">
                <Link to={""} className="flex">
                    <p>اقرأ المزيد</p>
                    <FaArrowLeft />
                </Link>
              </div>
            </div>

            <div className="cardContainer flex">
              <div className="cardImg">
                  <img src={whatWedo2} alt="our vision card img" />
              </div>
              <div className="cardFeatureName">
                <h2>رؤيتنا</h2>
              </div>
              <div className="cardSub">
                <p>لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor.</p>
              </div>
              <div className="readMoreLink flex">
                <Link to={""} className="flex">
                    <p>اقرأ المزيد</p>
                    <FaArrowLeft />
                </Link>
              </div>
            </div>

            <div className="cardContainer flex" >
              <div className="cardImg">
                  <img src={whatWedo3} alt="our mission card img" />
              </div>
              <div className="cardFeatureName">
                <h2>مهمتنا</h2>
              </div>
              <div className="cardSub">
                <p>لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor.</p>
              </div>
              <div className="readMoreLink flex">
                <Link to={""} className="flex">
                    <p>اقرأ المزيد</p>
                    <FaArrowLeft />
                </Link>
              </div>
            </div>

          </div>     
      </section>

      <PartnerCompanies />
      <MeethodsCries />

      <section className="pricingSection">
        <div className="sectionHeader container flex">
          
          <div className="headerText flex">
            <div className="smallTitle"><span>عرض خاص</span></div>
            <div className="sectionMainTitle">
              <h2>أسعارنا وخططنا</h2>
            </div>
          </div>
          
          <div className="loadMoreBtn">
            <button>تحميل المزيد</button>
          </div>
        </div>
        <div className="priceCards flex">
          <PricingCard
            btnClass="odd"
            title="فضي"
            price="$29.99/شهر"
            features={[
              "أسئلة تدريبية",
              "ملخص المعلومات الرسومية",
              "الوصول مدى الحياة",
              "فيديوهات تعليمية متحركة",
              "دعم عبر الإنترنت على مدار الساعة طوال أيام الأسبوع"
            ]}
          />

          <PricingCard
            btnClass="even"
            title="ذهبي"
            price="$59.99/شهر"
            features={[
              "أسئلة تدريبية متقدمة",
              "ملخص المعلومات الرسومية",
              "الوصول مدى الحياة",
              "فيديوهات تعليمية متحركة",
              "دعم عبر الإنترنت على مدار الساعة طوال أيام الأسبوع"
            ]}
          />
           <PricingCard
            btnClass="odd"
            title="فضة"
            price="$79.99/شهر"
            features={[
              "كل الميزات السابقة",
              "جلسات تعليمية مباشرة",
              "شهادات بعد الانتهاء",
              "وصول غير محدود للمحتوى",
              "دعم عبر الإنترنت على مدار الساعة طوال أيام الأسبوع"
            ]}
          />
        </div>
      </section>

      <About3dDesignCard />

     
     <div className="ourTeam container">
             <div className="sectionHeader container flex">
          
          <div className="headerText flex">
            <div className="smallTitle"><span>فريقنا</span></div>
            <div className="sectionMainTitle">
              <h2>الالتقاء بفريق الخبراء</h2>
            </div>
          </div>
          
          <div className="loadMoreBtn">
            <button>تحميل المزيد</button>
          </div>
        </div>

      <div className="aboutGroupMembers">
          {GroubMb.map((person) => (
            <GroupMemberCard
              key={person.id}
              img={person.img}
              title={person.title}
              text={person.text}
            />
          ))}
        </div>
     </div>
      
      <Subscribe />
    </>
  );}



export default About;
