
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  ExternalLink,
  X,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import credentialsData from "@/data/credentials.json";

type Credential = (typeof credentialsData)[number];

export default function Credentials() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCredential, setSelectedCredential] =
    useState<Credential | null>(null);

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(credentialsData.map((item) => item.issuer))
      ),
    ],
    []
  );

  const filteredCredentials = useMemo(() => {
    if (activeCategory === "All") return credentialsData;

    return credentialsData.filter(
      (item) => item.issuer === activeCategory
    );
  }, [activeCategory]);

  const selectedIndex = selectedCredential
    ? filteredCredentials.findIndex(
        (item) => item.id === selectedCredential.id
      )
    : -1;

  const navigateCredential = (direction: number) => {
    if (selectedIndex === -1 || filteredCredentials.length < 2) return;

    const nextIndex =
      (selectedIndex + direction + filteredCredentials.length) %
      filteredCredentials.length;

    setSelectedCredential(filteredCredentials[nextIndex]);
  };

  return (
    <section
      id="credentials"
      className="credentials-section section-padding"
    >
      <div className="container">
        {/* Heading */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">
            CREDENTIALS / CERTIFICATIONS
          </span>

          <h2>
            Learning never <span>stops.</span>
          </h2>

          <p>
            Professional certifications and learning achievements
            that reflect my continuous development in technology.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="credential-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Credential Grid */}
        <motion.div layout className="credentials-grid">
          <AnimatePresence mode="popLayout">
            {filteredCredentials.map((credential, index) => (
              <motion.article
                key={credential.id}
                layout
                className="credential-card"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                onClick={() => setSelectedCredential(credential)}
              >
                <div className="credential-image">
                  <Image
                    src={credential.image}
                    alt={`${credential.title} certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="credential-thumbnail"
                  />

                  <div className="credential-image-overlay">
                    <span>
                      <ExternalLink size={16} />
                      View Certificate
                    </span>
                  </div>
                </div>

                <div className="credential-content">
                  <div className="credential-card-top">
                    <Award size={19} />
                    <span>{credential.date}</span>
                  </div>

                  <h3>{credential.title}</h3>

                  <p className="credential-issuer">
                    {credential.issuer}
                  </p>

                  <div className="credential-technologies">
                    {credential.technologies
                      .slice(0, 4)
                      .map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Certificate Preview Modal */}
        <AnimatePresence>
          {selectedCredential && (
            <motion.div
              className="credential-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCredential(null)}
            >
              <motion.div
                className="credential-modal"
                role="dialog"
                aria-modal="true"
                aria-label={selectedCredential.title}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="credential-modal-close"
                  onClick={() => setSelectedCredential(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={20} />
                </button>

                <div className="credential-modal-image">
                  <Image
                    src={selectedCredential.image}
                    alt={selectedCredential.title}
                    fill
                    sizes="90vw"
                    className="credential-preview-image"
                  />
                </div>

                {filteredCredentials.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="credential-modal-arrow previous"
                      onClick={() => navigateCredential(-1)}
                      aria-label="Previous certificate"
                    >
                      <ChevronLeft size={22} />
                    </button>

                    <button
                      type="button"
                      className="credential-modal-arrow next"
                      onClick={() => navigateCredential(1)}
                      aria-label="Next certificate"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}

                <div className="credential-modal-info">
                  <span>{selectedCredential.issuer}</span>

                  <h3>{selectedCredential.title}</h3>

                  <p>
                    <CalendarDays size={15} />
                    {selectedCredential.date}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
