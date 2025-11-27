import { Route, Routes } from "react-router-dom";
import Header from "./components/header/header";
import Contact from "./pages/Contact/Contact";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Courses from "./pages/courses/Courses"; 
import CourseDetails from "./pages/courses/courseDetails.jsx";
import Footer from "./components/footer/footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course-details" element={<CourseDetails />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;

