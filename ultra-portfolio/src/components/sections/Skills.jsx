import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import SectionWrapper from "../common/SectionWrapper";
import GlassCard from "../common/Glasscard";
import SkillIcon from "../common/SkillIcon";
import Icon from "../common/Icon";
import { skills, skillGroups } from "../../data/skills";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "../motion/motionTokens";

const Skills = () => {
  const [activeGroup, setActiveGroup] = useState("All");
  const visualRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const visibleSkills =
    activeGroup === "All" ? skills : skills.filter((skill) => skill.group === activeGroup);

  return (
    <SectionWrapper
      id="skills"
      kicker="03 — the stack"
      title="Tools are only useful when they"
      accentWord="disappear."
      subtitle="A focused toolkit for turning a product idea into a stable, observable, and enjoyable experience."
    >
      <div className="skills-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Filter skills">
          {skillGroups.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveGroup(group)}
                className={isActive ? "active" : ""}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    className="filter-active-pill"
                    transition={SPRING_SNAPPY}
                  />
                )}
                <span className="filter-tab-label">{group}</span>
              </button>
            );
          })}
        </div>

        <span className="skills-count">
          <span className="live-dot" />
          <AnimatePresence mode="wait">
            <motion.span
              key={visibleSkills.length}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="tabular-nums inline-block"
            >
              {visibleSkills.length.toString().padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
          tools in rotation
        </span>
      </div>

      <div className="skills-layout">
        <div ref={visualRef} className="skills-visual-sticky">
          <GlassCard className="skills-visual-card">
            <div className="skills-visual-wrap">
              <motion.img
                src="/tech-stack-light.jpg"
                alt="Architectural illustration of connected servers, databases, APIs, and cloud infrastructure"
                className="skills-visual"
                style={{ y: imgY, scale: 1.06 }}
              />
              <div className="skills-visual-overlay" />
              <div className="skills-visual-caption">
                <span className="pulse-dot" />
                <span>Systems, APIs &amp; cloud</span>
                <small>01 / 04</small>
              </div>
            </div>
            <div className="skills-card-note">
              <Icon name="terminal" size={14} />
              <span>Always learning. Always shipping.</span>
              <span className="note-dash" />
            </div>
          </GlassCard>
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 10 }}
                transition={{
                  layout: { type: "spring", stiffness: 320, damping: 28 },
                  duration: 0.36,
                  delay: Math.min(index * 0.025, 0.2),
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -4 }}
              >
                <GlassCard className="skill-card">
                  <div className="skill-card-top">
                    <SkillIcon name={skill.icon} />
                    <span
                      className={`skill-level ${skill.level === "Core" ? "is-core" : "is-working"}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <h3>{skill.name}</h3>
                  <p>{skill.group}</p>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;
