import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Contact from "./pages/Contact/Contact";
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
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>
      <Header/>
      <Contact/>
    </>
);
}
export default App;
