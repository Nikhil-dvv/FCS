"use client";

import { useEffect, useState } from "react";

const phases = [
  "INITIALIZING STUDIO",
  "LOADING PROJECTS",
  "PREPARING EXPERIENCE",
  "READY",
];

export function IntroLoader() {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("studio-intro-complete") === "true") {
      const seenTimer = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(seenTimer);
    }

    const phaseTimer = window.setInterval(() => {
      setPhase((current) => Math.min(current + 1, phases.length - 1));
    }, 520);

    const hideTimer = window.setTimeout(() => {
      sessionStorage.setItem("studio-intro-complete", "true");
      setVisible(false);
    }, phases.length * 520 + 420);

    return () => {
      window.clearInterval(phaseTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="intro-loader" aria-live="polite" aria-label="Studio loading">
      <div className="intro-loader__inner">
        <span className="intro-loader__label">Studio</span>
        <strong>{phases[phase]}</strong>
        <div className="intro-loader__bar">
          <span style={{ width: `${((phase + 1) / phases.length) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
