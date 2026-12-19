import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../common/Icon";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#bento" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const StarMark = ({ size = 14 }) => (
  <svg
    className="star-mark"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
  </svg>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <motion.header
      className={`poster-topbar ${scrolled ? "is-scrolled" : ""}`}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: EASE_EDITORIAL }}
    >
      <div className="poster-topbar-inner">
        <a href="#hero" className="topbar-role" onClick={close}>
          <span className="topbar-role-accent">BACKEND DEVELOPER</span>
          <span>FULL-STACK ENGINEER</span>
        </a>

        <nav className="topbar-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-right">
          <a href="#contact" className="topbar-avail">
            <span>AVAILABLE FOR HIRE</span>
            <StarMark size={13} />
          </a>

          <button
            type="button"
            className="topbar-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="topbar-mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          >
            {navItems.map((item, idx) => (
              <a key={item.href} href={item.href} onClick={close}>
                <span className="mobile-idx">0{idx + 1}</span>
                <span>{item.label}</span>
                <Icon name="arrowRight" size={14} />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
