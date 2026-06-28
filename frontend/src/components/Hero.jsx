import React from "react";
import { Phone, ArrowRight, Star } from "lucide-react";
import { SITE } from "../site.config";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative bg-moffat-cream overflow-hidden"
    >
      {/* Top decorative red bar */}
      <div className="h-1.5 bg-moffat-red" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-12 md:pb-14">
        {/* Hero banner image */}
        <div
          data-testid="hero-banner"
          className="relative rounded-md overflow-hidden shadow-2xl border-2 border-white animate-float-up"
        >
          <img
            src={SITE.heroBannerUrl}
            alt="Quality flooring expertly fitted — Carpet & Lino fitted by A.Moffat"
            className="w-full h-auto block"
            fetchpriority="high"
          />
        </div>

        {/* CTA Strip */}
        <div className="mt-6 md:mt-8 grid md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              data-testid="hero-quote-cta"
              href="#quote"
              className="group inline-flex items-center justify-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold text-base px-7 py-4 rounded-sm shadow-lg shadow-moffat-red/25 transition-all hover:-translate-y-0.5"
            >
              GET MY FREE QUOTE
              <ArrowRight
                size={18}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <WhatsAppButton variant="hero" testId="hero-whatsapp-cta" />
            <a
              data-testid="hero-call-link"
              href={`tel:${SITE.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 text-moffat-navy hover:text-moffat-red font-bold text-base px-4 py-4 border-2 border-moffat-navy/15 hover:border-moffat-navy rounded-sm transition-colors"
            >
              <Phone size={16} strokeWidth={2.8} />
              {SITE.phone}
            </a>
          </div>
          <div className="md:col-span-5 flex md:justify-end items-center gap-3">
            <div className="flex items-center gap-0.5 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="text-sm font-semibold text-moffat-text">
              5★ on Google &amp; Facebook
            </span>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="relative bg-moffat-navy text-white py-3 overflow-hidden border-t-4 border-moffat-red">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center shrink-0">
              {[
                "FREE MEASURE & QUOTE",
                "QUALITY WORKMANSHIP",
                "FULLY INSURED",
                "OVER 20 YEARS EXPERIENCE",
                "DOMESTIC & COMMERCIAL",
                "LANDLORD SPECIALISTS",
                "COMPETITIVE PRICES",
                "COVERING COUNTY DURHAM",
              ].map((t) => (
                <span
                  key={t}
                  className="font-display text-sm md:text-base px-6 inline-flex items-center gap-6"
                >
                  {t}
                  <span className="h-1.5 w-1.5 rounded-full bg-moffat-red" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
