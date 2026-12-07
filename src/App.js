import React, { useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom";

import Home from './pages/Home';

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import useSpotlight from "./hooks/useSpotlight";
import { hideLoader } from "./appLoader";

import "./App.css";
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Other pages load on demand, so the home page doesn't ship the PDF viewer etc.
const Skill = lazy(() => import('./pages/Skillset'));
const Project = lazy(() => import('./pages/Projects'));
const Resume = lazy(() => import('./pages/Resume'));
const Contact = lazy(() => import('./pages/Contact'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));

// Re-mounts on every route change so each page fades in.
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div className="page-transition" key={location.pathname}>
      <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/skillset" element={<Skill />} />
          <Route path="/project" element={<Project />} />
          <Route path="/project/:projectId" element={<CaseStudy />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </div>
  );
}

function App() {
  useSpotlight();

  // The intro loader lives in public/index.html; dismiss it once the app has mounted.
  useEffect(() => {
    hideLoader();
  }, []);

  return (
    <Router>
      <div className="App" id="scroll">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <ScrollProgress />
        <Navbar />
        <ScrollToTop />
        <main id="main-content" tabIndex={-1}>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
