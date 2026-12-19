import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import { EASE_EDITORIAL, SPRING_MAGNETIC } from "./motionTokens";

export const RevealLine = ({ children, delay = 0, className = "", immediate = false }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "112%", opacity: 0.01 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </span>
  );
};

export const DrawUnderline = ({ delay = 0.65, color = "#2546F5" }) => {
  const prefersReduced = useReducedMotion();
  return (
    <svg
      className="draw-underline"
      viewBox="0 0 320 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M3 13.5C68 5.2 184 2.4 317 11.8"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: prefersReduced ? 1 : 0, opacity: prefersReduced ? 0.55 : 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: 0.95, delay, ease: EASE_EDITORIAL }}
      />
    </svg>
  );
};

export const Magnetic = ({ children, strength = 0.28, className = "" }) => {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_MAGNETIC);
  const springY = useSpring(y, SPRING_MAGNETIC);

  const handleMove = (event) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
};

export const SpotlightCard = ({
  children,
  className = "",
  spotlightColor = "rgba(37, 70, 245, 0.08)",
  style,
  ...props
}) => {
  const ref = useRef(null);

  const handleMouseMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-color", spotlightColor);
  };

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};

export const TiltCard = ({ children, className = "", maxTilt = 5 }) => {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 200, damping: 24, mass: 0.6 });
  const springRY = useSpring(rotateY, { stiffness: 200, damping: 24, mass: 0.6 });

  const handleMouseMove = (event) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRX,
          rotateY: springRY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

const ScrollWord = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="scroll-word">
      {word}{" "}
    </motion.span>
  );
};

export const ScrollHighlightText = ({ text, className = "" }) => {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.45"],
  });

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

export const CountUp = ({ to, decimals = 0, pad = 0, suffix = "", duration = 0.85 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || prefersReduced || hasAnimated.current) {
      return undefined;
    }
    hasAnimated.current = true;

    let frameId;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(to * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, to, duration, prefersReduced]);

  const displayValue = prefersReduced ? to : value;

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : pad > 0
      ? Math.round(displayValue).toString().padStart(pad, "0")
      : Math.round(displayValue).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};

export const InfiniteMarquee = ({ items, speed = 34, reverse = false, className = "" }) => {
  const prefersReduced = useReducedMotion();

  const renderSet = (suffix) => (
    <div className="marquee-track-group" aria-hidden={suffix === "b"}>
      {items.map((item, idx) => (
        <span className="marquee-item" key={`${item.label || item}-${suffix}-${idx}`}>
          <span className={`marquee-word ${item.serif ? "font-serif italic marquee-serif" : ""}`}>
            {item.label || item}
          </span>
          <span className="marquee-sep" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee-shell ${className}`} data-reduced={prefersReduced ? "true" : "false"}>
      <div
        className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-duration": `${speed}s` }}
      >
        {renderSet("a")}
        {renderSet("b")}
      </div>
    </div>
  );
};
