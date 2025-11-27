import { Route, Routes } from "react-router-dom";
<<<<<<< HEAD
import Header from "./components/header/header";
=======
import Header from "./components/header";

import Team from "./pages/Team/Team.jsx";
import Blog from "./pages/Blog/Blog.jsx";
>>>>>>> 6d2e79a2c774935a78143a0a3d2c4cc92fb2591c
import Contact from "./pages/Contact/Contact";


import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Courses from "./pages/courses/Courses";
import CourseDetails from "./pages/courses/courseDetails.jsx";
<<<<<<< HEAD
import Footer from "./components/footer/footer";
=======
import Footer from "./components/footer";
import InformationAboutTheWeb from "./pages/InformationAboutTheWeb/InformationAboutTheWeb.jsx";
>>>>>>> 6d2e79a2c774935a78143a0a3d2c4cc92fb2591c

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pages/Team" element={<Team />} />
        <Route path="/pages/Blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course-details" element={<CourseDetails />} />
        <Route path="/pages/Blog/BlogCard/:id" element={<InformationAboutTheWeb />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;

