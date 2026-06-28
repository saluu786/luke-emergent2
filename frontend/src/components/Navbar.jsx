import React, { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { SITE } from "../site.config";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Areas", href: "#coverage" },
  { label: "Why Us", href: "#why" },
  { label: "Quote", href: "#quote" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      data-testid="site-navbar"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm"
          : "bg-white/80 backdrop-blur"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <a
          data-testid="navbar-logo"
          href="#top"
          className="flex items-center gap-3 group"
        >
          <img
            src={SITE.logoUrl}
            alt="Carpet & Lino Fitted by A.Moffat logo"
            className="h-11 w-11 md:h-12 md:w-12 rounded-full object-contain"
          />
          <div className="leading-tight hidden sm:block">
            <p className="font-display font-extrabold text-[15px] md:text-base text-moffat-navy">
              Carpet & Lino
            </p>
            <p className="text-[11px] md:text-xs font-semibold text-moffat-red tracking-wider uppercase">
              Fitted by A.Moffat
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className="text-sm font-semibold text-gray-700 hover:text-moffat-navy transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 hover:after:w-full after:bg-moffat-red after:transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            data-testid="navbar-call-button"
            href={`tel:${SITE.phoneTel}`}
            className="inline-flex items-center gap-2 text-moffat-navy font-bold text-sm"
          >
            <Phone size={16} strokeWidth={2.5} />
            {SITE.phone}
          </a>
          <a
            data-testid="navbar-quote-cta"
            href="#quote"
            className="inline-flex items-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold text-sm px-5 py-2.5 rounded-md shadow-sm transition-all hover:-translate-y-0.5"
          >
            Free Quote
          </a>
        </div>

        <button
          data-testid="navbar-mobile-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-md text-moffat-navy hover:bg-gray-100"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="navbar-mobile-menu"
          className="md:hidden border-t border-gray-200 bg-white animate-float-up"
        >
          <div className="px-4 py-3 flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                className="py-3 border-b border-gray-100 last:border-0 text-base font-semibold text-gray-800"
              >
                {l.label}
              </a>
            ))}
            <a
              data-testid="mobile-nav-quote-cta"
              href="#quote"
              onClick={close}
              className="mt-3 inline-flex items-center justify-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold text-base px-5 py-3 rounded-md"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
