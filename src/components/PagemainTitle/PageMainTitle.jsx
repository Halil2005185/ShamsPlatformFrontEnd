import "./PageMainTitle.css"
import coursesHeroImage from "../../../public/courses-heroImage2.png"
import courseHeroImg from "../../../public/courseHeroImg-removebg-preview.png"
export default function PageMainTitle({title, description}){
    return(
      <section className="pageMainSection container flex">
        <div className="sectionTitle flex">
          <div className="title">
            <h1 className="flex">{title}</h1>
            <p>{description}</p>
          </div>
      
          <div className="heroImg flex">
            <img src={courseHeroImg} alt="الدورات" />
          </div>
        </div>
    </section>
    );
}