import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Icon from "../common/Icon";
import { skills } from "../../data/skills";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const educationItems = [
  {
    title: "Backend Developer — DCX WORKS",
    sub: "Python · DRF · React · PostgreSQL · 15+ REST APIs",
    date: "2025 — PRESENT",
  },
  {
    title: "B.E. in Electronics & Communication",
    sub: "CGPA 8.30 · Meta Back-End · IBM SQL Certified",
    date: "GRADUATE",
  },
  {
    title: "Building with the Claude API",
    sub: "AI Integration & Modern Backend Workflows",
    date: "CERTIFIED",
  },
];

const processSteps = [
  {
    num: "01",
    icon: "search",
    title: "DISCOVER",
    text: "Understanding product goals, user flows, data models, and edge cases before coding.",
  },
  {
    num: "02",
    icon: "lightbulb",
    title: "ARCHITECT",
    text: "Designing relational schemas, API contracts, JWT authentication, and RBAC rules.",
  },
  {
    num: "03",
    icon: "pen",
    title: "DESIGN",
    text: "Structuring predictable endpoints and clean, responsive React user experiences.",
  },
  {
    num: "04",
    icon: "code",
    title: "DEVELOP",
    text: "Building fast Python, Django REST, React, and indexed PostgreSQL systems.",
  },
  {
    num: "05",
    icon: "send",
    title: "DELIVER",
    text: "Testing, containerizing with Docker, deploying via CI/CD & AWS, and iterating.",
  },
];

const StarMark = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
  </svg>
);

const EditorialBento = () => {
  const processRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start 0.85", "end 0.5"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="bento" className="poster-bento">
      {/* Column 1: Education & Skills */}
      <motion.div
        className="bento-col bento-col-skills"
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      >
        <h2 className="bento-heading">EDUCATION &amp; SKILLS</h2>

        <p className="bento-subhead">EXPERIENCE &amp; EDUCATION</p>
        <div className="bento-edu-list">
          {educationItems.map((item) => (
            <div className="bento-edu-row" key={item.title}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.sub}</p>
              </div>
              <span className="bento-edu-date">{item.date}</span>
            </div>
          ))}
        </div>

        <p className="bento-subhead bento-subhead-skills">SKILLS</p>
        <div className="bento-skills-grid">
          {skills.map((skill) => (
            <motion.span
              key={skill.name}
              className={`bento-skill-chip ${skill.level === "Core" ? "is-core" : ""}`}
              whileHover={{ y: -2, borderColor: "#D61F26" }}
              transition={{ duration: 0.2 }}
            >
              {skill.name.toUpperCase()}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Column 2: Work Process */}
      <div id="process" ref={processRef} className="bento-col bento-col-process">
        <motion.h2
          className="bento-heading"
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        >
          WORK PROCESS
        </motion.h2>

        <div className="process-timeline">
          <div className="process-line-bg" aria-hidden="true" />
          <motion.div
            className="process-line-fill"
            style={{ scaleY: lineScale, transformOrigin: "50% 0%" }}
            aria-hidden="true"
          />

          {processSteps.map((step, idx) => (
            <motion.div
              className="process-step"
              key={step.num}
              initial={{ x: -8 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_EDITORIAL }}
            >
              <span className="process-num">{step.num}</span>
              <span className="process-icon-ring">
                <Icon name={step.icon} size={15} />
              </span>
              <div className="process-copy">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Column 3: Crimson Quote Panel */}
      <motion.aside
        className="bento-col bento-col-quote"
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, delay: 0.06, ease: EASE_EDITORIAL }}
      >
        <div className="quote-glow" aria-hidden="true" />
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          Good software is not just how it looks, it&apos;s how reliably it works.
        </blockquote>
        <p className="quote-signature">Kabish</p>

        <div className="quote-footer">
          <p>
            LET&apos;S CREATE
            <br />
            SOMETHING GREAT
            <br />
            TOGETHER.
          </p>
          <span className="quote-star">
            <StarMark size={13} />
          </span>
        </div>
      </motion.aside>
    </section>
  );
};

export default EditorialBento;
