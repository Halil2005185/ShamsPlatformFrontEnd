import "../Subscribe/Subscribe.css"
import designImg4 from "../../../public/subscribeCardBackImg4.png"
import designImg1 from "../../../public/subscribeCardBackImg1.png"
import designImg from "../../../public/subscribeCardBackImg.png"
import designImg3 from "../../../public/subscribeCardBackImg3.png"
export default function Subscribe(){
    return (
        <>
            <section className="subscribeSection container flex">
              <div className="subscribeSectionImg flex">
                <img src={designImg} alt="design img" id="subscribeOne"/>
                <img src={designImg1} alt="design img" id="subscribeTwo"/>
              </div>
                <div className="subsucriptionCardContent">
                  <div className="smallTitle">
                    <span>اشترِك الآن</span>
                </div>
                <div className="sectionMainTitle">
                  <h2>اشترك في النشرة الإخبارية لدينا</h2>
                </div>
                <div className="sectionDescription">
                  <p>
                    لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing إيليت. إينيانكومودو ليجولا  لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing إيليت. إينيانكومودو ليجولا 
                  </p>
                </div>

                <div className="emailContainer flex">
                    <input type="email" placeholder="بريدك الإلكتروني" required/>
                    <button type="submit">اشترِك</button>
                </div>
                </div>
                <div className="subscribeSectionImg flex">
                <img src={designImg3} alt="design img" id="subscribeThree"/>
                <img src={designImg4} alt="design img" id="subscribeFour"/>
              </div>
            </section>
        </>
    )
}