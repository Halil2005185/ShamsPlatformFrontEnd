import "../Subscribe/Subscribe.css"
import threeDCardImg from "../../../public/3dCard-removebg-preview.png"

export default function Subscribe(){
    return (
        <>
            <section className="subscribeSection container flex">
              <div className="sectionImg">
                <img src={threeDCardImg} alt="threeDDesignImg"  className="subsucribeFirstImg"/>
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
                <div className="sectionImg">
                  <img src={threeDCardImg} alt="threeDDesignImg"  className="subsucribeLastImg" />
                </div>
            </section>
        </>
    )
}