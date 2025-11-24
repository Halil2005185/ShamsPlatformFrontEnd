import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact/Contact";
function App() {
  return (
    <div>
      <Contact/>
  <Routes>
      {/* <Header /> */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      {/* <Footer /> */}
    </Routes>
    </div>
  
  );
}

export default App;
