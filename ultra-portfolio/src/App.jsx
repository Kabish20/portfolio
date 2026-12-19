import React, { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

import CustomCursor from "./components/layout/CustomCursor";
import ScrollProgress from "./components/layout/ScrollProgress";
import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import EditorialBento from "./components/sections/EditorialBento";
import Contact from "./components/sections/Contact";

const App = () => {
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (event) => {
      const anchor = event.target?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -12, duration: 1.05 });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="poster-shell">
        <div className="poster-grain" aria-hidden="true" />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main className="poster-main">
          <section id="hero">
            <Hero ready={true} />
          </section>

          <Projects />
          <EditorialBento />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
