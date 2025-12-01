import "./About3dDesignCard.css"
import threeDCardImg from "../../../public/3dCard-removebg-preview.png"
import { Link } from "react-router-dom";

export default function About3dDesignCard(){
    return(
        <>
            <div className="About3dDesignCard container flex">
              <div className="sectionImg">
                <img src={threeDCardImg} alt="threeDDesignImg"  className="threeDCardImg" id="threeDFirstImg"/>
              </div>
              <div className="cardContent">
                  <div className="smallTitle">
                    <span>أعط تعليقك</span>
                  </div>
                  <div className="sectionMainTitle">
                    <h2>دعونا نكتب عن التصميم ثلاثي الأبعاد؟</h2>
                  </div>
                  <div className="sectionDescription">
                    <p>لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing إيليت. إينيان كومودو ليجولا</p>
                  </div>
      
                  <Link to="/contact" className="contactUs">
                    <button>تواصل معنا</button>
                  </Link>
              </div>
              <div className="sectionImg">
                <img src={threeDCardImg} alt="threeDDesignImg"  className="threeDCardImg" id="threeDLastImg"/>
              </div>
            </div>
        </>
    )
}