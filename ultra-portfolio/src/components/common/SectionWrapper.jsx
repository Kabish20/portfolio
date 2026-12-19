import React from "react";
import { motion } from "framer-motion";
import { RevealLine } from "../motion/MotionPrimitives";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const SectionWrapper = ({ id, kicker, title, accentWord, titleAfter, subtitle, children }) => {
  return (
    <section id={id} className="section">
      <motion.div
        className="section-rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
      />

      <header className="section-header">
        <div className="section-header-main">
          {kicker && (
            <motion.p
              className="section-kicker"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            >
              <span className="kicker-dot" />
              {kicker}
            </motion.p>
          )}
          {(title || accentWord) && (
            <h2 className="section-title">
              <RevealLine delay={0.05}>
                {title}
                {accentWord && (
                  <>
                    {" "}
                    <em className="font-serif italic section-accent-word">{accentWord}</em>
                  </>
                )}
                {titleAfter && <> {titleAfter}</>}
              </RevealLine>
            </h2>
          )}
        </div>

        {subtitle && (
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_EDITORIAL }}
          >
            {subtitle}
          </motion.p>
        )}
      </header>

      {children}
    </section>
  );
};

export default SectionWrapper;
