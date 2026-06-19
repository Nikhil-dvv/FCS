"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import type { Work } from "@/lib/studio-data";
import Image from "next/image";
import type { CSSProperties, MouseEvent } from "react";

type WorkCardProps = {
  work: Work;
  priority?: boolean;
  large?: boolean;
};

export function WorkCard({ work, priority = false, large = false }: WorkCardProps) {
  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${y * -5}deg`);
    card.style.setProperty("--tilt-y", `${x * 5}deg`);
  };

  const resetMove = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <TransitionLink
      href={`/works/${work.slug}`}
      className={`work-card ${large ? "work-card--large" : ""}`}
      style={{ "--accent": work.accent } as CSSProperties}
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
    >
      <span className="work-card__media" aria-hidden="true">
        <Image
          src={work.image}
          alt=""
          fill
          priority={priority}
          sizes={large ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 33vw"}
        />
      </span>
      <span className="work-card__body">
        <span className="work-card__meta">{work.category}</span>
        <strong>{work.title}</strong>
        <span>{work.summary}</span>
      </span>
    </TransitionLink>
  );
}
