import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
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
        <Route path="/courses" element={<Courses />} />
      </Routes>
    </>
  );
}

export default App;
