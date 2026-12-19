import React, { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const MouseGlow = () => {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const smoothX = useSpring(x, { stiffness: 75, damping: 24, mass: 0.8 });
  const smoothY = useSpring(y, { stiffness: 75, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (prefersReduced) return undefined;
    const handler = (event) => {
      x.set(event.clientX - 280);
      y.set(event.clientY - 220);
    };
    window.addEventListener("pointermove", handler, { passive: true });
    return () => window.removeEventListener("pointermove", handler);
  }, [prefersReduced, x, y]);

  if (prefersReduced) return null;

  return (
    <motion.div
      className="mouse-glow"
      style={{ x: smoothX, y: smoothY }}
      aria-hidden="true"
    />
  );
};

export default MouseGlow;
