import { Hero } from "@/components/home/Hero";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkCard } from "@/components/works/WorkCard";
import { featuredWorks, process, services, testimonials } from "@/lib/studio-data";
import type { CSSProperties } from "react";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="featured" className="section section--featured">
        <div className="page-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Featured Works"
              title="Identity systems with enough gravity to be remembered."
              text="A curated selection across brand identity, logo design, poster systems, and social media campaigns."
            />
          </Reveal>

          <div className="featured-grid">
            {featuredWorks.map((work, index) => (
              <Reveal key={work.slug} delay={index * 0.06}>
                <WorkCard work={work} priority={index < 2} large={index === 0} />
              </Reveal>
            ))}
          </div>

          <div className="showcase-rail" aria-label="Horizontal work showcase">
            {featuredWorks.map((work) => (
              <TransitionLink
                key={`rail-${work.slug}`}
                href={`/works/${work.slug}`}
                style={{ "--accent": work.accent } as CSSProperties}
              >
                <span>{work.category}</span>
                <strong>{work.title}</strong>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="page-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Services"
              title="Designed for launches, refreshes, and brands ready to grow up."
            />
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="service-panel">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <strong>{service.price}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section process-section">
        <div className="page-shell process-section__grid">
          <Reveal>
            <div className="sticky-copy">
              <span className="eyebrow">Process</span>
              <h2>Strategy first, then the cinematic finish.</h2>
              <p>
                Every project moves through a clear sequence so the final visuals
                are beautiful, useful, and easy to deploy.
              </p>
            </div>
          </Reveal>

          <div className="process-list">
            {process.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05}>
                <article>
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section section--quiet">
        <div className="page-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Testimonials"
              title="Quiet systems. Loud client results."
              align="center"
            />
          </Reveal>
          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.05}>
                <blockquote>
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  <footer>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-band">
        <div className="page-shell contact-band__inner">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2>Ready to make the brand feel inevitable?</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <p>
                Bring the brief, the ambition, or the rough idea. The studio will
                shape it into a visual system people can recognize and remember.
              </p>
              <TransitionLink className="button button--primary" href="/contact">
                Send Inquiry
              </TransitionLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
