import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Icon from "../common/Icon";
import { CountUp, Magnetic } from "../motion/MotionPrimitives";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const StarMark = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
  </svg>
);

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);

  return (
    <div ref={heroRef} className="poster-hero">
      <div className="poster-hero-glow" aria-hidden="true" />

      {/* Giant Tall Crimson PORTFOLIO Wordmark Behind Portrait */}
      <div className="poster-wordmark-outer" aria-hidden="true">
        <motion.span
          className="poster-wordmark"
          style={{ y: wordmarkY }}
          initial={{ opacity: 0.92, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        >
          PORTFOLIO
        </motion.span>
      </div>

      {/* Centered Transparent Studio Portrait — Outer Flex Centers Cleanly Without Transform Conflict */}
      <div className="poster-portrait-outer">
        <motion.div
          className="poster-portrait-wrap"
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0.94, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        >
          <img
            src="/kabish-portrait.png"
            alt="Kabish M. Elangovan — Backend Developer & Full-Stack Engineer"
            className="poster-portrait"
          />
          <div className="poster-portrait-fade" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Editorial Left & Right Overlay Columns */}
      <div className="poster-hero-grid">
        <div className="poster-hero-left">
          <motion.p
            className="poster-script-hello"
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="poster-name"
            initial={{ opacity: 0.95, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.05, ease: EASE_EDITORIAL }}
          >
            <span>KABISH</span>
            <span>ELANGOVAN</span>
          </motion.h1>

          <motion.p
            className="poster-role-title"
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.1, ease: EASE_EDITORIAL }}
          >
            BACKEND DEVELOPER &amp;
            <br />
            FULL-STACK ENGINEER
          </motion.p>

          <motion.p
            className="poster-bio"
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_EDITORIAL }}
          >
            I design and build reliable APIs, clean interfaces, and production software with Python,
            Django REST Framework, React, and PostgreSQL. Focused on performance, auth, and details
            that make a difference.
          </motion.p>

          <motion.div
            className="poster-hero-meta"
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_EDITORIAL }}
          >
            <span className="poster-loc">
              <span className="poster-loc-icon">
                <Icon name="globe" size={12} />
              </span>
              AVAILABLE WORLDWIDE
            </span>

            <Magnetic strength={0.2}>
              <a
                href="https://drive.google.com/file/d/1pnjX6cxVcN-kqQiUxXKK--Fb9cZDIN3A/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="poster-mini-link"
                data-cursor="PDF"
              >
                RESUME <Icon name="arrowUpRight" size={12} />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="poster-hero-right">
          <motion.div
            className="poster-tagline-card"
            initial={{ opacity: 0.9, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE_EDITORIAL }}
          >
            <span className="poster-star-badge">
              <StarMark size={14} />
            </span>
            <p>
              Turning ideas
              <br />
              into powerful
              <br />
              digital experiences.
            </p>
          </motion.div>

          <motion.div
            className="poster-stats"
            initial={{ opacity: 0.92, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_EDITORIAL }}
          >
            <div className="poster-stat-row">
              <strong>
                <CountUp to={1} pad={1} duration={0.55} />
                <span>+</span>
              </strong>
              <small>
                YEAR
                <br />
                EXPERIENCE
              </small>
            </div>
            <div className="poster-stat-row">
              <strong>
                <CountUp to={15} duration={0.65} />
                <span>+</span>
              </strong>
              <small>
                REST APIS
                <br />
                SHIPPED
              </small>
            </div>
            <div className="poster-stat-row">
              <strong>
                <CountUp to={8.3} decimals={2} duration={0.7} />
              </strong>
              <small>
                B.E. ECE
                <br />
                CGPA
              </small>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
