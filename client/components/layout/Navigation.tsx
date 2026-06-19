"use client";

import { LOGO_PATH } from "@/lib/brand";
import { navLinks } from "@/lib/studio-data";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TransitionLink } from "../motion/TransitionLink";

const navIcons: Record<string, React.ReactNode> = {
  "/": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 11.5 12 5l8 6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 10v9h11v-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "/works": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 4 4 8l8 4 8-4-8-4Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12l8 4 8-4M4 16l8 4 8-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "/services": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d="M12 3v3.2M12 17.8V21M3 12h3.2M17.8 12H21M5.6 5.6l2.3 2.3M16.1 16.1l2.3 2.3M18.4 5.6l-2.3 2.3M7.9 16.1l-2.3 2.3"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3.4" />
    </svg>
  ),
  "/about": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="8.2" r="3.2" />
      <path d="M5.5 19.5c1.1-3.3 3.7-5 6.5-5s5.4 1.7 6.5 5" strokeLinecap="round" />
    </svg>
  ),
  "/contact": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4.5 7 12 12.5 19.5 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  const closeNavigation = () => setIsOpen(false);

  return (
    <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`}>
      <TransitionLink href="/" className="brand-mark" aria-label="Go to home">
        <Image className="brand-mark__image" src={LOGO_PATH} alt="" width={48} height={48} />
      </TransitionLink>

      <nav className="site-nav" aria-label="Primary">
        {navLinks.map((link) => (
          <TransitionLink
            key={link.href}
            href={link.href}
            className={isActive(link.href) ? "is-active" : ""}
          >
            {link.label}
          </TransitionLink>
        ))}
      </nav>

      <div className="site-header__actions">
        <TransitionLink href="/contact" className="site-header__cta">
          Hire Me
        </TransitionLink>

        <button
          className={`nav-toggle ${isOpen ? "nav-toggle--open" : ""}`}
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`nav-backdrop ${isOpen ? "nav-backdrop--open" : ""}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-nav-drawer"
        className={`nav-drawer ${isOpen ? "nav-drawer--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="nav-drawer__header">
          <span className="brand-mark" role="img" aria-label="FCD Studio">
            <Image className="brand-mark__image" src={LOGO_PATH} alt="" width={48} height={48} />
          </span>
          <button
            className="nav-drawer__close"
            type="button"
            aria-label="Close navigation"
            onClick={() => setIsOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <span className="nav-drawer__label">Navigation</span>

        <nav className="nav-drawer__links" aria-label="Mobile primary">
          {navLinks.map((link) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "is-active" : ""}
              onClick={closeNavigation}
            >
              <span className="nav-drawer__icon">{navIcons[link.href]}</span>
              {link.label}
            </TransitionLink>
          ))}
        </nav>

        <TransitionLink href="/contact" className="nav-drawer__cta" onClick={closeNavigation}>
          Hire Me
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </TransitionLink>
      </div>
    </header>
  );
}
