
"use client";

import { motion } from "motion/react";
import {
  GraduationCap,
  BriefcaseBusiness,
  BookOpen,
  ArrowUpRight,
  Download,
  MapPin,
  CalendarDays,
} from "lucide-react";

import profile from "@/data/profile.json";
import highlightsData from "@/data/highlights.json";

export default function Highlights() {
  const { experiences, education } = highlightsData;

  return (
    <section
      id="highlights"
      className="highlights-section section-padding"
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
            ABOUT / MY JOURNEY
          </span>

          <h2>
            A little about <span>me.</span>
          </h2>

          <p>
            My academic background, professional experience, and
            continuous journey in technology.
          </p>
        </motion.div>

        {/* Profile Introduction */}
        <motion.div
          className="highlights-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="highlights-intro-icon">
            <BookOpen size={25} />
          </div>

          <div className="highlights-intro-content">
            <span className="section-eyebrow">
              WHO I AM
            </span>

            <h3>{profile.name}</h3>

            <p>
              {profile.description}
            </p>

            <div className="highlights-intro-meta">
              <span>
                <MapPin size={15} />
                {profile.location}
              </span>

              <span>
                <BriefcaseBusiness size={15} />
                {profile.role}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <div className="highlights-subsection">
          <div className="highlights-subsection-heading">
            <BriefcaseBusiness size={20} />
            <h3>Experience & Activities</h3>
          </div>

          <div className="experience-timeline">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.id}
                className="experience-item"
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
              >
                <div className="experience-marker">
                  <span />
                </div>

                <div className="experience-card">
                  <div className="experience-card-top">
                    <span className="experience-type">
                      {experience.type}
                    </span>

                    <span className="experience-period">
                      <CalendarDays size={14} />
                      {experience.period}
                    </span>
                  </div>

                  <h4>{experience.title}</h4>

                  <span className="experience-organization">
                    {experience.organization}
                  </span>

                  <p>{experience.description}</p>

                  <div className="experience-tags">
                    {experience.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="highlights-subsection education-subsection">
          <div className="highlights-subsection-heading">
            <GraduationCap size={22} />
            <h3>Education</h3>
          </div>

          {education.map((item, index) => (
            <motion.article
              key={`${item.institution}-${index}`}
              className="education-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <div className="education-card-icon">
                <GraduationCap size={25} />
              </div>

              <div className="education-card-content">
                <span className="education-period">
                  {item.period}
                </span>

                <h4>{item.degree}</h4>

                <span className="education-institution">
                  {item.institution}
                </span>

                <div className="education-meta">
                  <span>{item.location}</span>
                  <span>GPA: {item.gpa}</span>
                  <span>{item.credits}</span>
                </div>

                <div className="education-thesis">
                  <span>UNDERGRADUATE THESIS</span>
                  <p>{item.thesis}</p>
                </div>

                {item.organization && (
                  <div className="education-organization">
                    <span>ORGANIZATIONAL EXPERIENCE</span>
                    <p>{item.organization}</p>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Resume CTA */}
        <motion.div
          className="highlights-resume"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="section-eyebrow">
              WANT TO KNOW MORE?
            </span>

            <h3>Let's explore my professional journey.</h3>

            <p>
              Take a closer look at my background, experience,
              and qualifications.
            </p>
          </div>

          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="highlights-resume-button"
          >
            <Download size={17} />
            View My Resume
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
