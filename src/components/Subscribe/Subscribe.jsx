import "../Subscribe/Subscribe.css"

export default function Subscribe(){
    return (
        <>
            <section className="subscribeSection container flex">
                <div className="smallTitle">
                    <span>اشترِك الآن</span>
                </div>
                <div className="sectionMainTitle">
                  <h2>اشترك في النشرة الإخبارية لدينا</h2>
                </div>
                <div className="sectionDescription">
                  <p>
                    لوريم إيبسوم دولور سيت أميت، consectetuer adipiscing إيليت. إينيان
                    كومودو ليجولا 
                  </p>
                </div>

                <div className="emailContainer flex">
                    <input type="email" placeholder="بريدك الإلكتروني" required/>
                    <button type="submit">اشترِك</button>

                </div>
            </section>
        </>
    )
}