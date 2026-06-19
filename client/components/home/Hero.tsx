"use client";

import { metrics } from "@/lib/studio-data";
import Image from "next/image";
import type { MouseEvent } from "react";
import { TransitionLink } from "../motion/TransitionLink";

const headline = "Designing Brands That People Remember.";
const headlineWords = headline.split(" ");

export function Hero() {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const section = event.currentTarget;
    const rect = section.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    section.style.setProperty("--parallax-x", `${x * 22}px`);
    section.style.setProperty("--parallax-y", `${y * 18}px`);
  };

  const resetParallax = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--parallax-x", "0px");
    event.currentTarget.style.setProperty("--parallax-y", "0px");
  };

  return (
    <section
      id="hero"
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetParallax}
    >
      <div className="hero-media" aria-hidden="true">
        <Image
          src="/portfolio/studio-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-media__image"
        />
      </div>

      <div className="hero-section__content page-shell">
        <div className="hero-copy">
          <span className="eyebrow">Independent brand design studio</span>
          <h1 className="hero-title" aria-label={headline}>
            {headlineWords.map((word, wordIndex) => (
              <span
                aria-hidden="true"
                className="hero-title__word"
                key={`${word}-${wordIndex}`}
              >
                {word.split("").map((char, charIndex) => (
                  <span
                    key={`${word}-${char}-${charIndex}`}
                    className="hero-title__char"
                    style={{
                      animationDelay: `${(wordIndex * 6 + charIndex) * 0.018}s`,
                    }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p>
            Premium visual identities, logos, posters, and campaign creatives
            for founders who need their brand to feel instantly considered.
          </p>
          <div className="hero-actions">
            <TransitionLink className="button button--primary" href="/works">
              View Works
            </TransitionLink>
            <TransitionLink
              className="button button--secondary"
              href="/contact"
            >
              Start a Project
            </TransitionLink>
          </div>
        </div>

        <div className="hero-metrics">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
