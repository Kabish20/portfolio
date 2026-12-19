import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionWrapper from "../common/SectionWrapper";
import GlassCard from "../common/Glasscard";
import Icon from "../common/Icon";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const responsibilities = [
  "Develop full-stack applications with Python, Django REST Framework, React, JavaScript, Tailwind CSS, and PostgreSQL.",
  "Designed and maintained 15+ RESTful APIs for authentication, travel packages, destinations, booking workflows, and admin operations.",
  "Implemented JWT authentication and role-based access control to protect API endpoints and application access.",
  "Optimized PostgreSQL schemas and queries through indexing and relational design to improve response times.",
  "Built responsive interfaces and integrated them with backend services for consistent, reliable user flows.",
  "Collaborated through Git branching, pull requests, Agile/Scrum, testing, and production deployment practices.",
];

const capabilities = [
  {
    icon: "server",
    title: "Backend architecture",
    text: "APIs, auth, business logic, and data models designed to be used and maintained.",
  },
  {
    icon: "code",
    title: "Product interfaces",
    text: "Responsive React experiences that make complicated workflows feel clear.",
  },
  {
    icon: "terminal",
    title: "Delivery mindset",
    text: "Git, Docker, AWS, Linux, testing, and the details between local and live.",
  },
];

const Experience = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <SectionWrapper
      id="experience"
      kicker="02 — experience"
      title="Building from the"
      accentWord="inside out."
      subtitle="My approach is backend-first, but the finish line is always a complete product experience."
    >
      <div className="experience-layout">
        <div ref={timelineRef} className="timeline-wrap">
          <div className="timeline-track" aria-hidden="true" />
          <motion.div
            className="timeline-line"
            style={{ scaleY: lineScale, transformOrigin: "50% 0%" }}
            aria-hidden="true"
          />

          <motion.div
            className="timeline-entry"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          >
            <div className="timeline-marker">
              <span className="timeline-ping" aria-hidden="true" />
              <span className="timeline-core" />
            </div>

            <div className="timeline-date">
              NOV 2025 — PRESENT <span>/</span> CHENNAI, INDIA
            </div>

            <div className="timeline-heading">
              <div>
                <h3>Backend Developer</h3>
                <p>DCX WORKS</p>
              </div>
              <span className="current-pill">
                <span className="live-dot" /> Current role
              </span>
            </div>

            <p className="timeline-summary">
              Owning the systems that power full-stack products — from the first data model to the
              final deployed flow.
            </p>

            <ul className="responsibility-list">
              {responsibilities.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                  whileHover={{ y: -2 }}
                >
                  <span className="resp-check">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="capability-stack">
          <p className="mini-label">Where I add value</p>
          {capabilities.map((capability, idx) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.1 + idx * 0.1, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
            >
              <GlassCard className="capability-card">
                <span className="capability-icon">
                  <Icon name={capability.icon} size={18} />
                </span>
                <div>
                  <h3>{capability.title}</h3>
                  <p>{capability.text}</p>
                </div>
                <Icon name="arrowUpRight" size={15} className="capability-arrow" />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
