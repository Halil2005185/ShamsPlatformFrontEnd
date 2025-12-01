import "./About.css";
import "../../styles/global.css";

import PartnerCompanies from "../../components/PartnerCompanies/PartnerCompanies"
import PageMainTitle from "../../components/PagemainTitle/PageMainTitle";
import MeethodsCries from "../../components/meethodeCreis/meethodecreis";
import Subscribe from "../../components/Subscribe/Subscribe";
import About3dDesignCard from "../../components/About3dDesignCard/About3dDesignCard"
import GroupMemberCard from "../../components/Team/GroupMemberCard"


import aboutMadesign from "../../../public/aboutMadesign2.png";
import whatWedo1 from "../../../public/whatWedo1.png";
import whatWedo2 from "../../../public/whatWedo2.png";
import whatWedo3 from "../../../public/whatWedo3.png";
import teamGirlProfile3 from "../../../public/manProfileImg-removebg-preview.png"
import teamGirlProfile2 from "../../../public/teamGirlProfile-removebg-preview.png"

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

      <Link to="/courses">
        <button className="pricingBtn">اشتري الآن</button>
      </Link>
    </div>
  );
}

function About() {
    const whatWeDoCards = [
      {
        id: 1,
        img: whatWedo1,
        alt: "who are we card img",
        title: "من نحن",
        description: [
          "لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor. لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor."
        ],
        link: ""
      },
      {
        id: 2,
        img: whatWedo2,
        alt: "our vision card img",
        title: "رؤيتنا",
        description: [          
          "لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor. لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor."
        ],
        link: ""
      },
      {
        id: 3,
        img: whatWedo3,
        alt: "our mission card img",
        title: "مهمتنا",
        description: [          
          "لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor. لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing  eget dolor."
        ],
        link: ""
      }
    ];
    

  const GroubMb = [
    { id: 2, img: teamGirlProfile3, title: "Halil", text: "Software Eng" },
    { id: 5, img: teamGirlProfile2, title: "Lujain", text: "Software Eng" },
    { id: 6, img: teamGirlProfile2, title: "Sheyma", text: "Software Eng" },
    { id: 7, img: teamGirlProfile3, title: "Sami", text: "Software Eng" },
  ];


  return (
    <>
      <PageMainTitle
        title=" معلومات عنا"
        description=" الصفحة الرئيسية. نبذه عنه"
      />
      <section className="container madisignSection flex">
        <div className="madisignSectionImg flex">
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
              <span>80%</span>
            </div>
            <div className="progressBar">
              <div className="progress progress1"></div>
            </div>
          </div>

          <div className="progressItem">
            <div className="label">
              <span>التصميم والرسوم المتحركة</span>
              <span>92%</span>
            </div>
            <div className="progressBar">
              <div className="progress progress2"></div>
            </div>
          </div>

          <div className="progressItem">
            <div className="label">
              <span>طالب ناجح</span>
              <span>74%</span>
            </div>
            <div className="progressBar">
              <div className="progress progress3"></div>
            </div>
          </div>

          <button className="readMore">اقرأ المزيد</button>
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
            {whatWeDoCards.map((card) =>(
              <div className="cardContainer flex">
                <div className="cardImg">
                  <img src={card.img} alt={card.alt} />
                </div>

                <div className="cardFeatureName">
                  <h2>{card.title}</h2>
                </div>
                          
                <div className="cardSub">
                  {card.description.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>

                <div className="readMoreLink flex">
                  <Link to={card.link} className="flex">
                    <p>اقرأ المزيد</p>
                    <FaArrowLeft />
                  </Link>
                </div>
              </div>
            ))}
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
          
          <Link to="/courses" className="loadMoreBtn">
            <button>تحميل المزيد</button>
          </Link>
        </div>
        <div className="priceCards container flex">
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
          
          <Link to="/pages/team" className="loadMoreBtn">
            <button>تحميل المزيد</button>
          </Link>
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
