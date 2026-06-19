"use client";

import { categories, works } from "@/lib/studio-data";
import { useMemo, useState } from "react";
import { Reveal } from "../motion/Reveal";
import { WorkCard } from "./WorkCard";

type Category = (typeof categories)[number];

export function WorksFilter() {
  const [active, setActive] = useState<Category>("All");

  const filteredWorks = useMemo(() => {
    if (active === "All") {
      return works;
    }

    return works.filter((work) => work.category === active);
  }, [active]);

  return (
    <div className="works-filter">
      <div className="category-bar" aria-label="Work categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={active === category ? "is-active" : ""}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="works-grid">
        {filteredWorks.map((work, index) => (
          <Reveal key={work.slug} delay={index * 0.05}>
            <WorkCard work={work} priority={index < 2} large={index === 0} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
