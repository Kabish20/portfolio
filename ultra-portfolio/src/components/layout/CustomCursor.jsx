import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const CustomCursor = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(pointer: fine)").matches
      : false
  );
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 280, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 280, damping: 28, mass: 0.5 });
  const dotX = useSpring(cursorX, { stiffness: 700, damping: 42, mass: 0.25 });
  const dotY = useSpring(cursorY, { stiffness: 700, damping: 42, mass: 0.25 });

  useEffect(() => {
    if (prefersReduced) return undefined;
    const media = window.matchMedia("(pointer: fine)");
    const onChange = (event) => setEnabled(event.matches);
    media.addEventListener?.("change", onChange);
    if (!media.matches) return () => media.removeEventListener?.("change", onChange);

    const onMove = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      const cursorEl = target?.closest?.("[data-cursor]");
      const interactiveEl = target?.closest?.("a, button, input, textarea");

      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor") || "");
        setHovered(true);
      } else if (interactiveEl) {
        setLabel("");
        setHovered(true);
      } else {
        setLabel("");
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      media.removeEventListener?.("change", onChange);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [prefersReduced, cursorX, cursorY]);

  if (!enabled) return null;
  const hasLabel = Boolean(label);

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <motion.div
        className={`cursor-ring ${hovered ? "is-hovered" : ""} ${hasLabel ? "has-label" : ""}`}
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : 1,
          width: hasLabel ? 78 : hovered ? 44 : 28,
          height: hasLabel ? 30 : hovered ? 44 : 28,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28, mass: 0.4 }}
      >
        {hasLabel && <span className="cursor-label">{label}</span>}
      </motion.div>

      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: pressed ? 0.55 : hovered ? 0.45 : 1,
        }}
        transition={{ duration: 0.16 }}
      />
    </div>
  );
};

export default CustomCursor;
