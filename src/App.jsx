import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Footer } from "./components";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import "./styles/global.css";

function CustomCursor() {
  const [dot, setDot] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const ringRef = { x: -100, y: -100 };

  useEffect(() => {
    let rx = -100, ry = -100;
    let dx = -100, dy = -100;
    let raf;

    const onMove = (e) => {
      dx = e.clientX; dy = e.clientY;
      setDot({ x: dx, y: dy });
      const el = document.elementFromPoint(dx, dy);
      setHovering(!!(el && (el.tagName === "BUTTON" || el.tagName === "A" || el.closest("button") || el.closest("a") || el.closest("[data-hover]"))));
    };

    const animate = () => {
      rx += (dx - rx) * 0.12;
      ry += (dy - ry) * 0.12;
      setRing({ x: rx, y: ry });
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div className="cursor-dot" style={{ transform: `translate(${dot.x - 4}px, ${dot.y - 4}px)` }} />
      <div className={`cursor-ring ${hovering ? "hover" : ""}`} style={{ transform: `translate(${ring.x - 18}px, ${ring.y - 18}px)` }} />
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppContent() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
