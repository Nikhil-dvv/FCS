"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(node, { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" });
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        node,
        { autoAlpha: 0, y: 44, clipPath: "inset(14% 0% 0% 0%)" },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, node);

    return () => context.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
