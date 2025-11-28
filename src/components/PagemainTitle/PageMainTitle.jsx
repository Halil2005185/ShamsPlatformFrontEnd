import "./PageMainTitle.css"
import coursesHeroImage from "../../../public/courses-heroImage.png"
export default function PageMainTitle({title, description}){
    return(
        <section className="mainSection container flex">
      <div className="sectionTitle flex">
        <div className="text">
          <div className="title">
          <h1>{title}</h1>
        </div>
        <div className="descrioption">
          <p>{description}</p>
        </div>
        </div>

         <div className="heroImage">
        <img src={coursesHeroImage} alt="الدورات" />
      </div>
      </div>
    </section>
    );
}