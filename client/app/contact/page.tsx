import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | FCD Studio",
  description:
    "Start a logo, brand identity, poster, social creative, campaign, or complete brand package project.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero page-shell contact-hero">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h1>Tell the studio what you are building next.</h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p>
            Share the essentials: name, email, phone, company, service, budget,
            and project details. The response can be shaped into a proper brief.
          </p>
        </Reveal>
      </section>

      <section className="section section--topless">
        <div className="page-shell contact-layout">
          <Reveal>
            <aside className="contact-aside">
              <span className="eyebrow">Studio Notes</span>
              <h2>Best for launches, premium refreshes, and complete identity systems.</h2>
              <p>
                Most projects begin with a discovery call, a scope recommendation,
                and a clear schedule before design work starts.
              </p>
            </aside>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
