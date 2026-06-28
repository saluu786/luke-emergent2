import React from "react";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import { SITE, TOWNS } from "../site.config";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-moffat-charcoal text-white pt-14 pb-10 border-t-4 border-moffat-red"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={SITE.logoUrl}
                alt="A.Moffat Flooring logo"
                className="h-14 w-14 rounded-full bg-white p-0.5"
              />
              <div className="leading-none">
                <p className="font-display text-lg">CARPET & LINO</p>
                <p className="text-xs font-bold text-moffat-red tracking-[0.18em] uppercase mt-1">
                  Fitted by A.Moffat
                </p>
              </div>
            </div>
            <p className="mt-5 text-white/70 text-sm leading-relaxed max-w-sm">
              Quality flooring fitted to perfection. Carpets, Lino, Vinyl, LVT,
              floor preparation and more — proudly serving County Durham & the
              North East for over 20 years.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                data-testid="footer-facebook"
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-10 w-10 rounded-sm bg-white/10 hover:bg-moffat-red inline-flex items-center justify-center transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                data-testid="footer-google"
                href={SITE.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google reviews"
                className="h-10 px-4 rounded-sm bg-white/10 hover:bg-moffat-red inline-flex items-center justify-center text-sm font-bold transition-colors"
              >
                Google Reviews ★
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="font-script text-2xl text-moffat-red leading-none">
              Get in touch
            </p>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <a
                  data-testid="footer-call"
                  href={`tel:${SITE.phoneTel}`}
                  className="flex items-center gap-3 text-white/90 hover:text-white"
                >
                  <Phone size={16} className="text-moffat-red" strokeWidth={2.5} />
                  <span className="font-semibold">{SITE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  data-testid="footer-whatsapp"
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/90 hover:text-white"
                >
                  <img
                    src={SITE.whatsappButtonImg}
                    alt="WhatsApp"
                    className="h-5 w-auto rounded-full flex-shrink-0"
                  />
                  <span className="font-semibold">WhatsApp {SITE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  data-testid="footer-email"
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-white/90 hover:text-white break-all"
                >
                  <Mail size={16} className="text-moffat-red" strokeWidth={2.5} />
                  <span className="font-semibold">{SITE.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <MapPin size={16} className="text-moffat-red" strokeWidth={2.5} />
                <span className="font-semibold">{SITE.coverage}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-script text-2xl text-moffat-red leading-none">
              Areas covered
            </p>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              {TOWNS.join(" · ")} and surrounding areas.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Carpet & Lino Fitted by A.Moffat. All rights reserved.
          </p>
          <p className="font-display text-xs text-white/70 tracking-widest">
            QUALITY WORK • GREAT FINISH • BUILT TO LAST
          </p>
        </div>
      </div>
    </footer>
  );
}
