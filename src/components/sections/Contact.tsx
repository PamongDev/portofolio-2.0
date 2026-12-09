
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  MapPin,
} from "lucide-react";
import {
  SiGithub,
  SiLinkerd,
} from "react-icons/si";

import profile from "@/data/profile.json";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-line" />
            GET IN TOUCH
          </span>

          <h2>
            Have an idea?
            <br />
            <span>Let's build something.</span>
          </h2>

          <p>
            I'm always interested in discussing new projects,
            creative ideas, and opportunities to contribute.
            Feel free to reach out.
          </p>
        </motion.div>

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="contact-card-top">
            <div className="contact-icon">
              <Mail size={22} />
            </div>

            <span className="contact-status">
              <span />
              {profile.availability}
            </span>
          </div>

          <span className="contact-label">DROP ME AN EMAIL</span>

          <a
            href={`mailto:${profile.email}`}
            className="contact-email"
          >
            {profile.email}
            <ArrowUpRight size={22} />
          </a>

          <button
            type="button"
            className="contact-copy"
            onClick={handleCopyEmail}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied!" : "Copy email address"}
          </button>

          <div className="contact-divider" />

          <div className="contact-card-bottom">
            <div className="contact-location">
              <MapPin size={16} />
              <span>{profile.location}</span>
            </div>

            <div className="contact-socials">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <SiGithub size={19} />
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <SiLinkerd size={19} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-bottom-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span>GOOD IDEAS START WITH A CONVERSATION.</span>
          <span>LET'S MAKE IT HAPPEN.</span>
        </motion.div>
      </div>
    </section>
  );
}
