import { Link } from "react-router-dom";
import "./About.css"
import "../styls/global.css"
import PageMainTitle from "../components/PageMainTitle";
// import AboutMadesign from "./aboutMadesign.png"
function About() {
  return (
  <>
<PageMainTitle 
  title=" معلومات عنا"
  description=" الصفحة الرئيسية. نبذه عنه"
/>
    <div className="aboutMadesign">
      <div className="sectionImg">
        <img src="" alt="" />
      </div>
    </div>
  </>
  );
}

export default About;
