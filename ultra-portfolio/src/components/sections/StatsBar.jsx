import React from "react";
import { motion } from "framer-motion";
import Icon from "../common/Icon";
import { InfiniteMarquee } from "../motion/MotionPrimitives";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const stats = [
  { value: "Python", label: "primary language" },
  { value: "Django", label: "backend framework" },
  { value: "React", label: "interface layer" },
  { value: "Postgres", label: "data I trust" },
];

const marqueeItems = [
  { label: "Python", serif: false },
  { label: "Django REST", serif: true },
  { label: "React 19", serif: false },
  { label: "PostgreSQL", serif: true },
  { label: "System Design", serif: false },
  { label: "JWT & RBAC", serif: true },
  { label: "Docker", serif: false },
  { label: "AWS Cloud", serif: true },
  { label: "Tailwind CSS", serif: false },
  { label: "CI/CD", serif: true },
];

const StatsBar = () => (
  <div className="stats-showcase" aria-label="Core technology stack">
    <div className="marquee-band">
      <InfiniteMarquee items={marqueeItems} speed={36} />
    </div>

    <motion.div
      className="stack-strip"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
    >
      <div className="stack-strip-label">
        <Icon name="code" size={15} /> Core stack
      </div>
      {stats.map((stat, idx) => (
        <motion.div
          className="stack-item"
          key={stat.value}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE_EDITORIAL }}
        >
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export default StatsBar;
