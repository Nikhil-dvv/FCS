import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { metrics, tools } from "@/lib/studio-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | FCD Studio",
  description:
    "The story, experience, tools, and design approach behind FCD Studio.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-shell about-hero">
        <Reveal>
          <span className="eyebrow">About</span>
          <h1>A focused studio for brands that value memory, restraint, and momentum.</h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p>
            FCD Studio builds visual systems that can hold a launch, a campaign,
            a retail moment, and a long-term brand story without losing their center.
          </p>
        </Reveal>
      </section>

      <section className="section section--topless">
        <div className="page-shell about-grid">
          <Reveal>
            <article className="about-story">
              <span className="eyebrow">Story</span>
              <h2>Design that feels quiet at first, then stays with you.</h2>
              <p>
                The studio approach is rooted in editorial composition, luxury
                material cues, and practical brand systems. The work avoids visual
                noise and favors recognition, pacing, and consistent execution.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="experience-panel">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--quiet">
        <div className="page-shell split-section">
          <Reveal>
            <SectionHeader
              eyebrow="Tools"
              title="Built with the tools that keep ideas sharp and production clean."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="tool-cloud">
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="page-shell approach-grid">
          {[
            ["Story", "Start from what the brand needs to be remembered for."],
            ["Experience", "Design every major touchpoint as part of one system."],
            ["Tools", "Keep the workflow precise enough for fast revisions."],
            ["Approach", "Make the work beautiful, usable, and easy to launch."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.05}>
              <article>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
