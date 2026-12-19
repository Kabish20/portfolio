import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Icon from "../common/Icon";
import { Magnetic } from "../motion/MotionPrimitives";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const contactConfig = {
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "rDIDnZjeT8onyO__V",
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_wpzto5g",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_vrpdrh8",
};

const StarMark = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
  </svg>
);

const useLiveClock = () => {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setClock("");
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return clock;
};

const ContactModal = ({ open, onClose }) => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const handleChange = (e) =>
    setFormData((cur) => ({ ...cur, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await emailjs.send(
        contactConfig.serviceId,
        contactConfig.templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || "Portfolio enquiry",
          message: formData.message,
          to_email: "kabishme@gmail.com",
        },
        contactConfig.publicKey
      );
      if (response.status !== 200) throw new Error("Message could not be sent");
      setStatus({ type: "success", message: "Message sent — I will get back to you soon." });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Failed to send email:", err);
      setStatus({
        type: "error",
        message: "Something went wrong. Please email me directly at kabishme@gmail.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="poster-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="poster-contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            data-lenis-prevent
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="poster-modal-close"
              onClick={onClose}
              aria-label="Close contact form"
            >
              <Icon name="close" size={18} />
            </button>

            <span className="poster-modal-kicker">START A CONVERSATION</span>
            <h3 id="contact-modal-title">SEND A MESSAGE</h3>

            <form onSubmit={handleSubmit} className="poster-form">
              <div className="poster-form-row">
                <label>
                  <span>NAME</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </label>
                <label>
                  <span>EMAIL</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label>
                <span>SUBJECT (OPTIONAL)</span>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role, project, or collaboration"
                />
              </label>

              <label>
                <span>MESSAGE</span>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about what you're building..."
                  required
                />
              </label>

              <button type="submit" className="poster-btn-red" disabled={isSubmitting}>
                {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                <Icon name="arrowUpRight" size={15} />
              </button>

              {status.message && (
                <p className={`poster-form-status ${status.type}`}>{status.message}</p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Contact = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const clock = useLiveClock();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("kabishme@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:kabishme@gmail.com";
    }
  };

  return (
    <footer id="contact" className="poster-footer">
      <div className="poster-footer-grid">
        {/* Left CTA Column */}
        <motion.div
          className="poster-footer-cta"
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        >
          <h2>
            LET&apos;S WORK
            <br />
            TOGETHER{" "}
            <span className="footer-star" aria-hidden="true">
              <StarMark size={18} />
            </span>
          </h2>
          <p>
            I&apos;m currently open for backend &amp; full-stack opportunities and collaborations.
            Let&apos;s build something reliable that drives results.
          </p>

          <Magnetic strength={0.22}>
            <button
              type="button"
              className="footer-avail-btn"
              onClick={() => setModalOpen(true)}
              data-cursor="Message"
            >
              <span className="footer-avail-ring">
                <Icon name="arrowRight" size={13} />
              </span>
              <span>AVAILABLE FOR HIRE — SEND A MESSAGE</span>
            </button>
          </Magnetic>
        </motion.div>

        {/* Middle Contact List */}
        <motion.div
          className="poster-footer-links"
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_EDITORIAL }}
        >
          <button type="button" className="footer-contact-row" onClick={handleCopy} data-cursor="Copy">
            <span className="footer-contact-icon">
              <Icon name={copied ? "check" : "mail"} size={15} />
            </span>
            <span>{copied ? "Copied: kabishme@gmail.com" : "kabishme@gmail.com"}</span>
          </button>

          <a
            href="https://github.com/Kabish20"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-row"
            data-cursor="GitHub"
          >
            <span className="footer-contact-icon">
              <Icon name="github" size={15} />
            </span>
            <span>github.com/Kabish20</span>
          </a>

          <a
            href="https://www.linkedin.com/in/kabish-fullstack"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-row"
            data-cursor="LinkedIn"
          >
            <span className="footer-contact-icon">
              <Icon name="linkedin" size={15} />
            </span>
            <span>linkedin.com/in/kabish-fullstack</span>
          </a>

          <div className="footer-contact-row is-static">
            <span className="footer-contact-icon">
              <Icon name="mapPin" size={15} />
            </span>
            <span>Chennai, India</span>
          </div>
        </motion.div>

        {/* Right Laptop Studio Visual */}
        <motion.div
          className="poster-footer-visual"
          initial={{ scale: 0.98 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
        >
          <img src="/footer-laptop.jpg" alt="Dark minimal workstation laptop and mug" />
          <div className="poster-footer-visual-fade" aria-hidden="true" />
        </motion.div>
      </div>

      <div className="poster-copyright">
        <span>© {new Date().getFullYear()} KABISH M. ELANGOVAN</span>
        {clock && <span className="tabular-nums">CHENNAI, IN — {clock} IST</span>}
        <a href="#hero" className="poster-top-link">
          BACK TO TOP <Icon name="arrowUpRight" size={13} />
        </a>
      </div>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </footer>
  );
};

export default Contact;
