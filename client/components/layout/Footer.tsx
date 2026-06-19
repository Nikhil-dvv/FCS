"use client";

import { LOGO_PATH } from "@/lib/brand";
import { navLinks, services } from "@/lib/studio-data";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "../motion/Reveal";
import { TransitionLink } from "../motion/TransitionLink";

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
        <path d="M8 10.5v6M8 7.8v.2M12 16.5v-4c0-1.2.9-2 2-2s2 .8 2 2v4M12 12.6v3.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Behance",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3.5 6.5h5c1.7 0 2.8 1 2.8 2.4 0 1.2-.7 1.9-1.6 2.2 1.1.3 1.9 1.1 1.9 2.5 0 1.7-1.3 2.9-3.1 2.9h-5v-10Z" strokeLinejoin="round" />
        <path d="M3.5 11.4h4.4" />
        <path d="M14.8 13.2c0-1.9 1.3-3.4 3.2-3.4s3 1.4 3 3.3v.3h-5.2c.1 1.3 1 2.1 2.2 2.1.9 0 1.5-.4 1.9-1l1 .7c-.6 1-1.7 1.6-2.9 1.6-2 0-3.2-1.5-3.2-3.6Z" strokeLinejoin="round" />
        <path d="M15.6 7.2h4" strokeLinecap="round" />
      </svg>
    ),
  },
];

const policyLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const chevron = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Footer() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [policyOpen, setPolicyOpen] = useState(false);

  const toggleGroup = (title: string) =>
    setOpenGroup((current) => (current === title ? null : title));

  const linkGroups = [
    {
      title: "Navigation",
      links: navLinks.map((link) => ({ label: link.label, href: link.href })),
    },
    {
      title: "Services",
      links: services.slice(0, 5).map((service) => ({ label: service.title, href: "/services" })),
    },
    {
      title: "Contact",
      links: [
        { label: "hello@fcd.studio", href: "mailto:hello@fcd.studio" },
        { label: "+1 555 013 6290", href: "tel:+15550136290" },
        { label: "Start a project", href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="page-shell">
        <Reveal>
          <div className="footer-cta">
            <div className="footer-cta__content">
              <h3>Ready to Build Something?</h3>
              <p>Let&apos;s create a brand identity that people remember.</p>
            </div>
            <TransitionLink href="/contact" className="footer-cta__button">
              Start a project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </TransitionLink>
          </div>
        </Reveal>

        <div className="site-footer__grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="footer-brand__mark" aria-hidden="true">
                <Image className="footer-brand__logo" src={LOGO_PATH} alt="" width={36} height={36} />
              </span>
              <span>FCD Studio</span>
            </div>
            <p className="footer-tagline">
              Designing brand identities, campaigns, and visual systems for ambitious brands.
            </p>
            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="footer-socials__link"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => {
            const isOpen = openGroup === group.title;
            const groupId = `footer-group-${group.title.toLowerCase()}`;

            return (
              <div className="footer-list" key={group.title}>
                <button
                  type="button"
                  className="footer-list__title"
                  aria-expanded={isOpen}
                  aria-controls={groupId}
                  onClick={() => toggleGroup(group.title)}
                >
                  {group.title}
                  <span className={`footer-list__chevron ${isOpen ? "is-open" : ""}`}>{chevron}</span>
                </button>
                <div id={groupId} className={`footer-list__links ${isOpen ? "is-open" : ""}`}>
                  {group.links.map((link) =>
                    link.href.startsWith("/") ? (
                      <TransitionLink key={link.label} href={link.href}>
                        {link.label}
                      </TransitionLink>
                    ) : (
                      <a key={link.label} href={link.href}>
                        {link.label}
                      </a>
                    ),
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="footer-policies">
          <button
            type="button"
            className="footer-list__title"
            aria-expanded={policyOpen}
            aria-controls="footer-policies-links"
            onClick={() => setPolicyOpen((value) => !value)}
          >
            Policies
            <span className={`footer-list__chevron ${policyOpen ? "is-open" : ""}`}>{chevron}</span>
          </button>
          <div id="footer-policies-links" className={`footer-list__links ${policyOpen ? "is-open" : ""}`}>
            {policyLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} FCD Studio. All rights reserved.</span>
          <div className="footer-bottom-links">
            {policyLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
