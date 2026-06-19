import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorksFilter } from "@/components/works/WorksFilter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Works | FCD Studio",
  description:
    "Selected brand identity, logo design, poster design, and social media advertising work from FCD Studio.",
};

export default function WorksPage() {
  return (
    <>
      <section className="page-hero page-shell">
        <Reveal>
          <span className="eyebrow">Works</span>
          <h1>Selected systems for brands that need presence.</h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p>
            Filter by discipline and open a case study for the client overview,
            challenge, process, mockups, deliverables, and results.
          </p>
        </Reveal>
      </section>

      <section className="section section--topless">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Categories"
            title="Brand Identity, Logo Design, Poster Design, Social Media Ads."
          />
          <WorksFilter />
        </div>
      </section>
    </>
  );
}
