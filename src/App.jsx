import { Route, Routes } from "react-router-dom";
import Header from "./components/header/header";
import Team from "./pages/Team/Team.jsx";
import Blog from "./pages/Blog/Blog.jsx";
import FAQ from "./pages/FAQ/Faq.jsx";
import Contact from "./pages/Contact/Contact";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Courses from "./pages/courses/Courses";
import Sadaqah from "./pages/Sadaqah/Sadaqah.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy.jsx"
import TermsConditions from "./pages/TermsConditions/TermsConditions.jsx"
import CourseDetails from "./pages/CourseDetails/CourseDetails.jsx";
import Footer from "./components/footer/footer";
import InformationAboutTheWeb from "./pages/InformationAboutTheWeb/SingleBlogInfo.jsx";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop.jsx";
import NotFoundPage from "./components/NotFoundPage404/NotFoundPage.jsx";
<<<<<<< HEAD
import LongIn from "./pages/LongIn/LongIn.jsx";
import CreateAnAccount from "./pages/CreateAnAccount/CreateAnAccount.jsx";
=======
import Profil from "./pages/profil/Profile.jsx";
>>>>>>> b5dbb5a7e9223f6b564a9bde3c7d417e4f485c14
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pages/Team" element={<Team />} />
        <Route path="/pages/Blog" element={<Blog />} />
        <Route path="/pages/FAQ" element={<FAQ />} />
<<<<<<< HEAD
        <Route path="/pages/Blog/BlogCard/:id" element={<InformationAboutTheWeb />} />
        <Route path="/LongIn" element={<LongIn />} />
        <Route path="/CreateAnAccount" element={<CreateAnAccount />} />
=======
        <Route path="/profile" element={<Profil />} />
>>>>>>> b5dbb5a7e9223f6b564a9bde3c7d417e4f485c14
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/Sadaqah" element={<Sadaqah />} />
        <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
        <Route path="/TermsConditions" element={<TermsConditions />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
<<<<<<< HEAD
=======
        <Route
          path="/pages/Blog/BlogCard/:id"
          element={<InformationAboutTheWeb />}
        />
>>>>>>> b5dbb5a7e9223f6b564a9bde3c7d417e4f485c14
        <Route path="/NotFoundPage" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <ScrollToTop />
      <Footer />
    </>
  );
}
export default App;
