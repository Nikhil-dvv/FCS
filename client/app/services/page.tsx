import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { process, services } from "@/lib/studio-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | FCD Studio",
  description:
    "Logo design, brand identity, poster design, social media creatives, campaign creatives, and complete brand packages.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero page-shell">
        <Reveal>
          <span className="eyebrow">Services</span>
          <h1>Luxury design support for identity, campaigns, and launch moments.</h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p>
            Choose a focused deliverable or a complete brand package. Each
            engagement is structured for clarity, momentum, and clean handoff.
          </p>
        </Reveal>
      </section>

      <section className="section section--topless">
        <div className="page-shell">
          <div className="services-grid services-grid--expanded">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="service-panel">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <strong>{service.price}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--quiet">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Process"
            title="A clear project rhythm from discovery to delivery."
          />
          <div className="process-strip">
            {process.map((item) => (
              <Reveal key={item.step}>
                <article>
                  <span>{item.step}</span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <TransitionLink className="button button--primary" href="/contact">
            Book the Studio
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
