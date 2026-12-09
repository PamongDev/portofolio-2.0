
"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Wrench,
  Layers,
  ArrowUpRight,
} from "lucide-react";

import techStackData from "@/data/tech-stack.json";
import projectsData from "@/data/projects.json";
import type { Project } from "@/types/project";

const technologies = techStackData;
const projects = projectsData as Project[];

const categoryConfig = [
    { id: "frontend", label: "Frontend", icon: Code2 },
    { id: "backend", label: "Backend", icon: Server },
    { id: "database", label: "Database", icon: Database },
    { id: "ai-ml", label: "AI & ML", icon: BrainCircuit },
    { id: "data", label: "Data", icon: ChartNoAxesCombined },
    { id: "tools", label: "Tools", icon: Wrench },
    { id: "all", label: "All", icon: Layers },
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const filteredTechnologies = useMemo(() => {
    if (activeCategory === "all") return technologies;

    return technologies.filter(
      (technology) => technology.category === activeCategory
    );
  }, [activeCategory]);

  const selectedTechnology = technologies.find(
    (technology) => technology.id === selectedTech
  );

  const relatedProjects = selectedTech
    ? projects.filter((project) =>
        project.technologies.includes(selectedTech)
      )
    : [];

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setSelectedTech(null);
  };

  return (
    <section id="stack" className="tech-stack-section section-padding">
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">
            TECHNOLOGY / MY TOOLKIT
          </span>

          <h2>
            Tools I <span>work with.</span>
          </h2>

          <p>
            Technologies and tools I use to build digital products,
            develop intelligent systems, and explore data-driven solutions.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="tech-category-filters">
          {categoryConfig.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                className={isActive ? "active" : ""}
                onClick={() => handleCategoryChange(category.id)}
              >
                <Icon size={15} />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Technology Grid */}
        <motion.div layout className="tech-grid">
          <AnimatePresence mode="popLayout">
            {filteredTechnologies.map((technology, index) => (
              <motion.button
                layout
                key={technology.id}
                type="button"
                className={`tech-card ${
                  selectedTech === technology.id ? "selected" : ""
                }`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.025,
                }}
                onClick={() =>
                  setSelectedTech((current) =>
                    current === technology.id ? null : technology.id
                  )
                }
              >
                <span className="tech-card-icon">
                  <Code2 size={19} />
                </span>

                <span className="tech-card-name">
                  {technology.name}
                </span>

                <span className="tech-card-indicator">
                  {selectedTech === technology.id ? "Selected" : "Explore"}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Selected Technology Details */}
        <AnimatePresence mode="wait">
          {selectedTechnology && (
            <motion.div
              key={selectedTechnology.id}
              className="tech-related-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="tech-related-heading">
                <div>
                  <span className="section-eyebrow">
                    TECHNOLOGY SELECTED
                  </span>
                  <h3>{selectedTechnology.name}</h3>
                  <p>
                    Projects where I have used this technology.
                  </p>
                </div>

                <button
                  type="button"
                  className="tech-clear-button"
                  onClick={() => setSelectedTech(null)}
                >
                  Clear selection
                </button>
              </div>

              {relatedProjects.length > 0 ? (
                <div className="tech-related-projects">
                  {relatedProjects.map((project) => (
                    <a
                      key={project.id}
                      href="#work"
                      className="tech-related-project"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight size={17} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="tech-no-project">
                  No project has been linked to this technology yet.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
