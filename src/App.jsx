import { Route, Routes } from "react-router-dom";
import Header from "./components/header";

import Team from "./page/Team/Team";
import Blog from "./page/Blog/Blog";
import Contact from "./pages/Contact/Contact";


import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Courses from "./pages/courses/Courses"; 
import CourseDetails from "./pages/courses/courseDetails.jsx";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/page/Team" element={<Team />} />
        <Route path="/page/Blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course-details" element={<CourseDetails />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;

