import "./About.css";
import "../../styles/global.css";

import PartnerCompanies from "../../components/MethodologySection/PartnerCompanies/PartnerCompanies"
import PageMainTitle from "../../components/PagemainTitle/PageMainTitle";
import MethodologySection from "../../components/MethodologySection/MethodologySection";
import Subscribe from "../../components/Subscribe/Subscribe";

import aboutMadesign from "../../../public/aboutMadesign.png";
import whatWedo1 from "../../../public/whatWedo1.png";
import whatWedo2 from "../../../public/whatWedo2.png";
import whatWedo3 from "../../../public/whatWedo3.png";

import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
function About() {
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
      <MethodologySection />

      <Subscribe />
    </>
  );}



export default About;
