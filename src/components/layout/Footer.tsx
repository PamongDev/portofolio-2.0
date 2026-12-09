
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import profile from "@/data/profile.json";
import navigation from "@/data/navigation.json";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import { SiGithub, SiLinkerd } from "react-icons/si";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState("2026");

  useEffect(() => {
    setCurrentYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="#home" className="footer-logo">
            pamong<span>.dev</span>
          </Link>

          <p>
            Building digital products and exploring
            intelligent solutions through engineering.
          </p>

          <div className="footer-socials">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <SiGithub size={19} />
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <SiLinkerd size={19} />
            </a>
          </div>
        </div>

        <div className="footer-navigation">
          <h3>Navigation</h3>

          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-contact">
          <h3>Get in touch</h3>

          <p>Have a project or opportunity in mind?</p>

          <a href={`mailto:${profile.email}`} className="footer-email">
            {profile.email}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} {profile.name}. All rights reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to top
          <ArrowUp size={15} />
        </a>

        <span>Designed & built with curiosity.</span>
      </div>
    </footer>
  );
}
