
"use client";

import { motion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  ArrowUpRight,
  Layers3,
} from "lucide-react";

import expertiseData from "@/data/expertise.json";
import techStackData from "@/data/tech-stack.json";

const expertiseIcons = {
  "full-stack": Code2,
  "ai-ml": BrainCircuit,
};

export default function Expertise() {
  return (
    <section id="expertise" className="expertise-section section-padding">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">
            EXPERTISE / WHAT I DO
          </span>

          <h2>
            Areas of <span>expertise.</span>
          </h2>

          <p>
            Combining software engineering and artificial intelligence
            to create practical digital solutions.
          </p>
        </motion.div>

        <div className="expertise-grid">
          {expertiseData.map((item, index) => {
            const Icon =
              expertiseIcons[item.id as keyof typeof expertiseIcons] ??
              Layers3;

            const relatedTechnologies = item.technologies
              .map((technologyId) =>
                techStackData.find(
                  (technology) => technology.id === technologyId
                )
              )
              .filter(Boolean);

            return (
              <motion.article
                key={item.id}
                className="expertise-card"
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -7 }}
              >
                <div className="expertise-card-top">
                  <div className="expertise-icon">
                    <Icon size={27} />
                  </div>

                  <span className="expertise-index">
                    0{index + 1}
                  </span>
                </div>

                <div className="expertise-card-content">
                  <span className="expertise-subtitle">
                    {item.subtitle}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

                <div className="expertise-technologies">
                  <span className="expertise-label">
                    CORE TECHNOLOGIES
                  </span>

                  <div className="expertise-tech-list">
                    {relatedTechnologies.map((technology) =>
                      technology ? (
                        <span key={technology.id}>
                          {technology.name}
                        </span>
                      ) : null
                    )}
                  </div>
                </div>

                <div className="expertise-card-footer">
                  <span>Explore my capabilities</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
