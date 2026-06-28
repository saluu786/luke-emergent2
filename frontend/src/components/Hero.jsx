import React from "react";
import { Phone, MessageCircle, Star, MapPin, ShieldCheck } from "lucide-react";
import { SITE } from "../site.config";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden bg-moffat-navy text-white"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1769736436809-eab3de70b175"
          alt="Beautiful herringbone LVT flooring"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-moffat-navyDeep via-moffat-navy/95 to-moffat-navy/80" />
        {/* Diagonal red accent */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-moffat-red/30 blur-3xl" />
        <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-moffat-red/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-20 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div className="animate-float-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider mb-5">
              <MapPin size={14} strokeWidth={2.5} />
              <span>Covering {SITE.coverage}</span>
            </div>

            <h1
              data-testid="hero-headline"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight"
            >
              Quality Flooring{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-white">Fitted To</span>
                <span className="absolute -inset-x-2 inset-y-1 bg-moffat-red/0 -z-10" />
              </span>{" "}
              <span className="text-moffat-red">Perfection.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
              Carpets, Lino, Vinyl, LVT, stair runners and complete subfloor
              preparation — supplied and expertly fitted by a trusted local
              specialist with over <strong>20 years' experience</strong>.
            </p>

            {/* Trust pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Free Measure & Quote",
                "Fully Insured",
                "Domestic & Commercial",
                "Landlord Specialists",
              ].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 text-xs font-semibold"
                >
                  <ShieldCheck size={12} strokeWidth={2.8} />
                  {b}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                data-testid="hero-quote-cta"
                href="#quote"
                className="inline-flex items-center justify-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold text-base px-6 py-4 rounded-md shadow-lg shadow-moffat-red/30 transition-all hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Get My Free Quote
              </a>
              <a
                data-testid="hero-whatsapp-cta"
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-moffat-navy hover:bg-gray-100 font-bold text-base px-6 py-4 rounded-md shadow-lg transition-all hover:-translate-y-0.5 w-full sm:w-auto"
                style={{ color: "#0f265c" }}
              >
                <MessageCircle size={18} strokeWidth={2.5} />
                WhatsApp {SITE.phone}
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3 text-white/80">
              <div className="flex items-center gap-0.5 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="text-sm font-medium">
                Reviewed on Google & Facebook
              </span>
            </div>
          </div>

          {/* Right visual card */}
          <div className="relative hidden lg:block">
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/15 rounded-2xl p-6 shadow-2xl">
              <img
                src={SITE.logoUrl}
                alt="Brand logo"
                className="mx-auto h-28 w-28 rounded-full bg-white p-1"
              />
              <p className="mt-5 text-center font-display text-2xl font-extrabold">
                {SITE.microTagline}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <p className="text-3xl font-display font-black text-white">
                    20+
                  </p>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mt-1">
                    Years experience
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <p className="text-3xl font-display font-black text-white">
                    £0
                  </p>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mt-1">
                    Free measure & quote
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <p className="text-3xl font-display font-black text-white">
                    15+
                  </p>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mt-1">
                    Towns covered
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <p className="text-3xl font-display font-black text-white">
                    5★
                  </p>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mt-1">
                    Customer rated
                  </p>
                </div>
              </div>
              <a
                href={`tel:${SITE.phoneTel}`}
                data-testid="hero-card-call"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold py-3 rounded-md"
              >
                <Phone size={16} strokeWidth={2.5} />
                Call {SITE.phone}
              </a>
            </div>
            {/* Decorative floating accent */}
            <div className="absolute -z-10 top-4 -right-4 h-full w-full rounded-2xl bg-moffat-red/20 blur-2xl" />
          </div>
        </div>
      </div>

      {/* Bottom diagonal divider */}
      <svg
        className="block w-full text-moffat-bg"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,60 L1440,0 L1440,60 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
