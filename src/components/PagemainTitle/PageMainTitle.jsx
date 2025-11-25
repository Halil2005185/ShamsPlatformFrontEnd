import "./PageMainTitle.css"

export default function PageMainTitle({title, description}){
    return(
        <section className="mainSection">
      <div className="sectionTitle flex">
        <div className="title">
          <h1>{title}</h1>
        </div>
        <div className="descrioption">
          <p>{description}</p>
        </div>
      </div>
    </section>
    );
}