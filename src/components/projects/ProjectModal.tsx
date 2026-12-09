
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
} from "motion/react";
import {
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Code
} from "lucide-react";

import type { Project } from "@/types/project";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  const images =
    project && project.gallery.length > 0
      ? project.gallery
      : project
        ? [project.thumbnail]
        : [];

  // Reset gallery when a different project is selected.
  useEffect(() => {
    setActiveImage(0);
  }, [project?.id]);

  // Close with Escape and prevent background scrolling.
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight" && images.length > 1) {
        setActiveImage((current) => (current + 1) % images.length);
      }

      if (event.key === "ArrowLeft" && images.length > 1) {
        setActiveImage(
          (current) => (current - 1 + images.length) % images.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, images.length, onClose]);

  const showPreviousImage = () => {
    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.97 }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              className="project-modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <div className="project-modal-content">
              {/* Image Gallery */}
              <div className="project-modal-gallery">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={images[activeImage]}
                    className="project-modal-image"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src={images[activeImage]}
                      alt={`${project.title} preview`}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 900px"
                      className="project-modal-thumbnail"
                    />
                  </motion.div>
                </AnimatePresence>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="project-gallery-arrow previous"
                      onClick={showPreviousImage}
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={22} />
                    </button>

                    <button
                      type="button"
                      className="project-gallery-arrow next"
                      onClick={showNextImage}
                      aria-label="Next image"
                    >
                      <ChevronRight size={22} />
                    </button>

                    <div className="project-gallery-counter">
                      {activeImage + 1} / {images.length}
                    </div>
                  </>
                )}
              </div>

              {/* Project Information */}
              <div className="project-modal-details">
                <div className="project-modal-heading">
                  <div>
                    <span className="project-category">
                      {project.category}
                    </span>

                    <h2 id="project-modal-title">{project.title}</h2>
                  </div>

                  <span className="project-modal-year">
                    {project.year}
                  </span>
                </div>

                <p className="project-modal-description">
                  {project.description}
                </p>

                {/* Role */}
                <div className="project-modal-block">
                  <h3>MY ROLE</h3>
                  <p>{project.role}</p>
                </div>

                {/* Highlights */}
                {project.highlights.length > 0 && (
                  <div className="project-modal-block">
                    <h3>KEY HIGHLIGHTS</h3>

                    <ul className="project-highlights">
                      {project.highlights.map((highlight, index) => (
                        <li key={index}>
                          <span className="highlight-dot" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div className="project-modal-block">
                  <h3>TECHNOLOGIES</h3>

                  <div className="project-technologies modal-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                {/* Project Links */}
                <div className="project-modal-links">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link primary"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Code size={17} />
                      GitHub
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.links.documentation && (
                    <a
                      href={project.links.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FileText size={17} />
                      Documentation
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
