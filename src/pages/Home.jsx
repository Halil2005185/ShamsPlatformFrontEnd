import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <Link className="link" to="/about">
        Click to go to about !
      </Link>
      <img src="/vite.svg" alt="vite image !" />
    </div>
  );
}

export default Home;
