import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
<<<<<<< HEAD
import Team from "./page/Team";
import Blog from "./page/Blog";
=======
import Contact from "./pages/Contact/Contact";
>>>>>>> 98344367403e102fd1b9ad45efc54cc3a1cf4520
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Courses from "./pages/courses/Courses"; 

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
<<<<<<< HEAD
        <Route path="/page/Team" element={<Team />} />
        <Route path="/page/Blog" element={<Blog />} />
=======
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
>>>>>>> 98344367403e102fd1b9ad45efc54cc3a1cf4520
      </Routes>
    </>
  );
}

export default App;

