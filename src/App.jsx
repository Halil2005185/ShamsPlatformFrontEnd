import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Team from "./page/Team";
import Blog from "./page/Blog";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/page/Team" element={<Team />} />
        <Route path="/page/Blog" element={<Blog />} />
      </Routes>
    </>
  );
}

export default App;
