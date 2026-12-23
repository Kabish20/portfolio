import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../common/Icon";
import { projects } from "../../data/projects";
import { EASE_EDITORIAL } from "../motion/motionTokens";

const CaseStudyModal = ({ active, onClose }) => {
  useEffect(() => {
    if (!active) return undefined;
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
  }, [active, onClose]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="poster-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26 }}
          onClick={onClose}
        >
          <motion.div
            className="poster-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="poster-modal-title"
            data-lenis-prevent
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="poster-modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <Icon name="close" size={18} />
            </button>

            <div className="poster-modal-media">
              <img src={active.project.image} alt={`${active.project.title} preview`} />
              <span className="poster-modal-num">
                0{active.index + 1} / {active.project.year}
              </span>
            </div>

            <div className="poster-modal-body">
              <span className="poster-modal-kicker">{active.project.type}</span>
              <h3 id="poster-modal-title">{active.project.title}</h3>
              <p className="poster-modal-eyebrow">{active.project.eyebrow}</p>
              <p className="poster-modal-desc">{active.project.description}</p>

              <div className="poster-modal-outcome">
                <span>OUTCOME</span>
                <p>{active.project.outcome}</p>
              </div>

              <div className="poster-modal-highlights">
                {active.project.highlights.map((item) => (
                  <span key={item}>
                    <Icon name="check" size={12} /> {item}
                  </span>
                ))}
              </div>

              <div className="poster-modal-tags">
                {active.project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="poster-modal-actions">
                <a
                  href={active.project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="poster-btn-red"
                >
                  <Icon name={active.project.isLive ? "external" : "github"} size={15} />
                  {active.project.isLive ? "VISIT LIVE SITE" : "VIEW SOURCE"}
                  <Icon name="arrowUpRight" size={14} />
                </a>
                {active.project.githubLink && (
                  <a
                    href={active.project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poster-btn-outline poster-btn-inline"
                  >
                    <Icon name="github" size={14} /> SOURCE
                  </a>
                )}
                <button type="button" className="poster-btn-outline" onClick={onClose}>
                  CLOSE
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ProjectCard = ({ project, index, onOpen, isMarquee = false }) => (
  <article
    className={`poster-project-card ${isMarquee ? "is-marquee-card" : ""}`}
    onClick={() => onOpen({ project, index })}
    data-cursor="Inspect"
    tabIndex={isMarquee ? -1 : 0}
    role="button"
    aria-label={`Open case study for ${project.title}`}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen({ project, index });
      }
    }}
  >
    <div className="poster-project-frame">
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading={index < 3 ? "eager" : "lazy"}
      />
      <div className="poster-project-sheen" aria-hidden="true" />
    </div>

    <div className="poster-project-caption">
      <span className="poster-project-num">0{index + 1}</span>
      <div className="poster-project-info">
        <h3>{project.title.toUpperCase()}</h3>
        <p>{project.type.toUpperCase()}</p>
      </div>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="poster-project-arrow"
        aria-label={project.isLive ? `Visit ${project.title} live site` : `Open ${project.title} on GitHub`}
        onClick={(e) => e.stopPropagation()}
        data-cursor={project.isLive ? "Live" : "GitHub"}
      >
        <Icon name={project.isLive ? "arrowUpRight" : "arrowRight"} size={17} />
      </a>
    </div>
  </article>
);

const Projects = () => {
  const [showGrid, setShowGrid] = useState(false);
  const [activeCase, setActiveCase] = useState(null);

  return (
    <section id="projects" className="poster-projects">
      <div className="poster-section-bar">
        <motion.h2
          className="poster-section-title"
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        >
          SELECTED PROJECTS
        </motion.h2>

        <button
          type="button"
          className="poster-view-all"
          onClick={() => setShowGrid((v) => !v)}
        >
          <span>{showGrid ? "AUTO SCROLL VIEW" : `VIEW ALL PROJECTS (${projects.length})`}</span>
          <span className="poster-long-arrow" aria-hidden="true">
            <Icon name="arrowRight" size={16} />
          </span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!showGrid ? (
          <motion.div
            key="marquee"
            className="poster-marquee-viewport"
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
          >
            <div className="poster-marquee-track">
              <div className="poster-marquee-group">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={`a-${project.title}`}
                    project={project}
                    index={index}
                    onOpen={setActiveCase}
                    isMarquee
                  />
                ))}
              </div>
              <div className="poster-marquee-group" aria-hidden="true">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={`b-${project.title}`}
                    project={project}
                    index={index}
                    onOpen={setActiveCase}
                    isMarquee
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="poster-projects-grid"
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onOpen={setActiveCase}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <CaseStudyModal active={activeCase} onClose={() => setActiveCase(null)} />
    </section>
  );
};

export default Projects;
