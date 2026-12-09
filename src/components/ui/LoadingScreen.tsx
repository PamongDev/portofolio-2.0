
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let value = 0;

    const interval = window.setInterval(() => {
      value = Math.min(value + 2, 100);
      setProgress(value);

      if (value >= 100) {
        window.clearInterval(interval);

        window.setTimeout(() => {
          setIsVisible(false);
        }, 350);
      }
    }, 25);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="loading-content">
            <motion.div
              className="loading-logo"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              pamong<span>.dev</span>
            </motion.div>

            <div className="loading-caption">
              <span>INITIALIZING EXPERIENCE</span>
              <span>{progress}%</span>
            </div>

            <div className="loading-track">
              <motion.div
                className="loading-progress"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.15, ease: "linear" }}
              />
            </div>

            <motion.p
              className="loading-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              BUILDING DIGITAL EXPERIENCES
            </motion.p>
          </div>

          <div className="loading-corner loading-top">
            PORTFOLIO / 2026
          </div>

          <div className="loading-corner loading-bottom">
            FULL STACK × AI
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
