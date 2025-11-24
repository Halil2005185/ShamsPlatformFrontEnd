import "./About.css";
import "../../styles/global.css";
import PageMainTitle from "../../components/PagemainTitle/PageMainTitle";
import aboutMadesign from "../../../public/aboutMadesign.png"
function About() {
  return (
    <>
      <PageMainTitle
        title=" معلومات عنا"
        description=" الصفحة الرئيسية. نبذه عنه"
      />
      <div className="test">
        <div className="sectionimg">
          <img src={aboutMadesign} alt="" />
        </div>
        <div className="sectionContent"></div>
      </div>
    </>
  );
}

export default About;
