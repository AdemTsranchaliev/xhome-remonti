import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Legal from "./pages/Legal";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import { phone, phoneDisplay } from "./data";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const node = document.querySelector(hash);
      if (node) {
        node.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/uslugi" element={<Services />} />
          <Route path="/proekti" element={<Projects />} />
          <Route path="/za-nas" element={<About />} />
          <Route path="/kontakti" element={<Contact />} />
          <Route path="/poveritelnost" element={<Legal />} />
        </Routes>
      </main>
      <Footer />
      <div className="callbar">
        <a href={`tel:${phone}`}>{phoneDisplay}</a>
        <Link to="/kontakti">Оглед</Link>
      </div>
    </BrowserRouter>
  );
}
