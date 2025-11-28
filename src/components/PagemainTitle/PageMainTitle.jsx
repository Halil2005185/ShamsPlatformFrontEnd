import "./PageMainTitle.css"
import coursesHeroImage from "../../../public/courses-heroImage2.png"
export default function PageMainTitle({title, description}){
    return(
        <section className="mainSection container flex">
      <div className="sectionTitle flex">
        <div className="title">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <div className="heroImg flex">
          <img src={coursesHeroImage} alt="الدورات" />
        </div>
      </div>
    </section>
    );
}