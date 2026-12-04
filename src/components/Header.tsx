"use client";

import { useEffect, useState } from "react";
import { SALON_CONFIG } from "@/config";
import {
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  ScissorsIcon,
  WhatsAppIcon,
} from "@/components/Icons";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-shadow duration-200 ${
        scrolled
          ? "border-gold/35 bg-ivory/95 shadow-[0_8px_28px_-8px_rgba(31,27,22,0.14)] backdrop-blur-md"
          : "border-gold-light/50 bg-ivory/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="/#home"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-ink transition-opacity duration-200 hover:opacity-85"
          aria-label={SALON_CONFIG.businessName}
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep shadow-xs">
            <ScissorsIcon className="h-5 w-5" />
          </span>
          <span className="font-serif text-2xl font-bold tracking-[0.14em] text-ink sm:text-[26px]">
            LUCY&apos;S
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-base font-medium text-ink transition-colors duration-200 hover:bg-gold-pale/70 hover:text-gold-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SALON_CONFIG.telHref}
            className="btn-interactive inline-flex items-center gap-2 rounded-full border border-gold/60 bg-surface px-4 py-2 text-base font-medium text-ink hover:border-gold-deep hover:bg-gold-pale/50"
          >
            <PhoneIcon className="h-4 w-4 text-gold-deep" />
            <span>{SALON_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={SALON_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-interactive inline-flex items-center gap-2 rounded-full bg-gold-deep px-5 py-2 text-base font-semibold text-surface shadow-xs hover:bg-ink"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="btn-interactive inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-surface text-ink md:hidden"
        >
          {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile hamburger slide-down drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`overflow-hidden border-t border-gold-light/40 bg-ivory transition-[max-height,opacity] duration-300 ease-out md:hidden ${
          menuOpen ? "max-h-[480px] opacity-100" : "pointer-events-none max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink transition-colors duration-200 hover:bg-gold-pale/60"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-1 gap-2.5 border-t border-gold-light/40 pt-3 sm:grid-cols-2">
            <a
              href={SALON_CONFIG.telHref}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="btn-interactive inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-surface px-4 py-2.5 text-base font-medium text-ink"
            >
              <PhoneIcon className="h-4 w-4 text-gold-deep" />
              <span>{SALON_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SALON_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="btn-interactive inline-flex items-center justify-center gap-2 rounded-full bg-gold-deep px-4 py-2.5 text-base font-semibold text-surface"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
