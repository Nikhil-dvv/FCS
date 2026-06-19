import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { works } from "@/lib/studio-data";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);

  if (!work) {
    return {
      title: "Case Study | FCD Studio",
    };
  }

  return {
    title: `${work.title} Case Study | FCD Studio`,
    description: work.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);

  if (!work) {
    notFound();
  }

  return (
    <>
      <section className="case-hero page-shell" style={{ "--accent": work.accent } as CSSProperties}>
        <Reveal>
          <TransitionLink href="/works" className="back-link">
            Works
          </TransitionLink>
          <span className="eyebrow">{work.category}</span>
          <h1>{work.title}</h1>
          <p>{work.summary}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="case-hero__image">
            <Image src={work.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 48vw" />
          </div>
        </Reveal>
      </section>

      <section className="case-overview page-shell">
        {[
          ["Client", work.client],
          ["Industry", work.industry],
          ["Timeline", work.timeline],
          ["Services", work.services.join(", ")],
        ].map(([label, value]) => (
          <Reveal key={label}>
            <article>
              <span>{label}</span>
              <strong>{value}</strong>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="case-story page-shell">
        <aside className="case-story__pin">
          <div>
            <Image src={work.image} alt="" fill sizes="(max-width: 1024px) 100vw, 34vw" />
          </div>
        </aside>

        <div className="case-story__content">
          <Reveal>
            <article className="case-block">
              <span>Challenge</span>
              <h2>Finding the signal beneath the surface.</h2>
              <p>{work.challenge}</p>
            </article>
          </Reveal>

          <Reveal>
            <article className="case-block">
              <span>Design Process</span>
              <h2>Built like a launch system, not a static artifact.</h2>
              <ol>
                {work.process.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </article>
          </Reveal>

          <Reveal>
            <article className="case-block">
              <span>Final Outcome</span>
              <h2>A brand world with enough discipline to travel.</h2>
              <p>{work.outcome}</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section mockup-section">
        <div className="page-shell mockup-section__grid">
          <Reveal>
            <div>
              <span className="eyebrow">Mockups</span>
              <h2>Material, digital, and campaign surfaces moving together.</h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mockup-frame">
              <Image src={work.image} alt="" fill sizes="(max-width: 1024px) 100vw, 62vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--quiet">
        <div className="page-shell deliverables-grid">
          <Reveal>
            <article>
              <span className="eyebrow">Deliverables</span>
              <ul>
                {work.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article>
              <span className="eyebrow">Results</span>
              <ul>
                {work.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
