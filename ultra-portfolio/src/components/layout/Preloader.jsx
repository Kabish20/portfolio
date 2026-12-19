import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_CURTAIN, EASE_EDITORIAL } from "../motion/motionTokens";

const Preloader = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(prefersReduced ? 100 : 0);
  const [isDone, setIsDone] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return undefined;
    }

    const duration = 860;
    const start = performance.now();
    let frameId;
    let timer;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        timer = window.setTimeout(() => {
          setIsDone(true);
          onComplete?.();
        }, 140);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (timer) clearTimeout(timer);
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="poster-preloader"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.72, ease: EASE_CURTAIN }}
          aria-hidden="true"
        >
          <div className="poster-preloader-inner">
            <div className="poster-preloader-meta">
              <span>BACKEND DEVELOPER</span>
              <span>CHENNAI · 2026</span>
            </div>

            <div className="poster-preloader-center">
              <div className="overflow-hidden">
                <motion.p
                  className="poster-preloader-title"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
                >
                  PORTFOLIO
                </motion.p>
              </div>
              <p className="poster-preloader-name">Kabish Elangovan</p>
            </div>

            <div className="poster-preloader-foot">
              <div className="poster-preloader-track">
                <motion.div
                  className="poster-preloader-fill"
                  style={{ scaleX: progress / 100 }}
                />
              </div>
              <span className="tabular-nums">{progress.toString().padStart(2, "0")}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
