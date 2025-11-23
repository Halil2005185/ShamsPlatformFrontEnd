import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
function App() {
  return (
    <Routes>
      {/* <Header /> */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      {/* <Footer /> */}
    </Routes>
  );
}

export default App;
