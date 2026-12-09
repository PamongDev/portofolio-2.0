"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export default function HeroAnimations() {
  useGSAP(() => {
    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    timeline
      .fromTo(
        ".hero-status",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
      .fromTo(
        ".hero-eyebrow",
        { opacity: 0, x: -25 },
        { opacity: 1, x: 0, duration: 0.6 },
        "-=0.3"
      )
      .fromTo(
        ".hero-title",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.2"
      )
      .fromTo(
        ".hero-name, .hero-role, .hero-description",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
        },
        "-=0.5"
      )
      .fromTo(
        ".hero-actions",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.3"
      )
      .fromTo(
        ".hero-social",
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        "-=0.2"
      );

    gsap.fromTo(
      ".hero-visual",
      {
        opacity: 0,
        y: 60,
        scale: 0.92,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        delay: 0.3,
        ease: "power3.out",
      }
    );

    gsap.fromTo(
      ".floating-card",
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        delay: 1.2,
        stagger: 0.2,
        ease: "back.out(1.7)",
      }
    );

    // Floating animation
    gsap.to(".floating-card-top", {
      y: -12,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".floating-card-bottom", {
      y: 12,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return null;
}