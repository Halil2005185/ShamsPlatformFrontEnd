import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";

function Home() {
  return (
    <div>
      <Link className="link" to="/about">
        Click to go to about !
      </Link>
      <img src="/vite.svg" alt="vite image !" />
      {[
        { name: "Ali", textColor: "red" },
        { name: "Sami", textColor: "yellow" },
      ].map((item) => {
        return <CourseCard name={item.name} textColor={item.textColor} />;
      })}
    </div>
  );
}

export default Home;
