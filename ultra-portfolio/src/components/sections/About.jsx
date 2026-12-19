import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../common/SectionWrapper";
import GlassCard from "../common/Glasscard";
import Icon from "../common/Icon";
import { ScrollHighlightText } from "../motion/MotionPrimitives";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const principles = [
  {
    number: "01",
    title: "Understand the system",
    text: "I map the user journey, data model, and edge cases before I write the first endpoint.",
  },
  {
    number: "02",
    title: "Make the core reliable",
    text: "Validation, auth, predictable responses, and thoughtful queries are part of the product.",
  },
  {
    number: "03",
    title: "Ship the whole thing",
    text: "I care about the handoff between backend, frontend, tests, and the deployed experience.",
  },
];

const certifications = [
  "Meta Back-End Developer",
  "IBM SQL & Relational Databases",
  "Building with the Claude API",
];

const About = () => (
  <SectionWrapper
    id="about"
    kicker="01 — about me"
    title="The work is"
    accentWord="invisible."
    titleAfter="The impact isn't."
    subtitle="A backend-first engineer with a product mindset and a bias toward simple, dependable systems."
  >
    <div className="about-grid">
      <div className="about-story">
        <ScrollHighlightText
          className="large-copy"
          text="I like the part of software that makes everything else feel easy."
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
        >
          At DCX WORKS, I develop and maintain full-stack applications across Python, Django REST
          Framework, React, JavaScript, Tailwind CSS, and PostgreSQL. My work sits between product
          intent and production reality: turning requirements into API contracts, business logic,
          interfaces, and deployable releases.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
        >
          I&apos;m especially interested in authentication, role-based access, relational data,
          booking workflows, and performance. Good code is important; good decisions that keep a
          system understandable six months later are even better.
        </motion.p>

        <motion.a
          href="#experience"
          className="text-link"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.25, ease: EASE_EDITORIAL }}
        >
          See how I work <Icon name="arrowRight" size={15} />
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.8, delay: 0.12, ease: EASE_EDITORIAL }}
      >
        <GlassCard className="principles-card">
          <div className="card-topline">
            <span>working principles</span>
            <Icon name="spark" size={15} />
          </div>
          <div className="principles-list">
            {principles.map((principle, idx) => (
              <motion.div
                className="principle"
                key={principle.number}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.18 + idx * 0.08, ease: EASE_EDITORIAL }}
                whileHover={{ x: 6 }}
              >
                <span className="principle-number">{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
                <span className="principle-arrow" aria-hidden="true">
                  <Icon name="arrowUpRight" size={14} />
                </span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>

    <motion.div
      className="certification-row"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
    >
      <span className="cert-label">Continually learning</span>
      <div className="cert-pills">
        {certifications.map((cert) => (
          <motion.span
            key={cert}
            className="cert-pill"
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="cert-pill-dot" />
            {cert}
          </motion.span>
        ))}
      </div>
    </motion.div>
  </SectionWrapper>
);

export default About;
