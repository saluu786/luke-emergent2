import React from "react";
import { Check } from "lucide-react";
import { CLIENTS, SITE } from "../site.config";

const MISSION_POINTS = [
  "Professional, reliable service",
  "Honest advice & competitive prices",
  "Quality products from trusted suppliers",
  "Expert installation with attention to detail",
  "A clean, tidy and respectful service",
  "Flooring you'll be proud of for years to come",
];

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="section-pad bg-moffat-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Mission */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
              About us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-moffat-navy mt-2 tracking-tight leading-tight">
              Trusted local flooring specialists.
            </h2>
            <p className="mt-5 text-gray-700 text-base sm:text-lg leading-relaxed">
              Welcome to <strong>Carpet & Lino Fitted by A.Moffat</strong> —
              proudly serving County Durham and the surrounding areas. We
              specialise in supplying and fitting high-quality flooring for
              homes, landlords, letting agents and commercial properties.
            </p>
            <p className="mt-4 text-gray-700 text-base leading-relaxed">
              From your free measure and quotation through to the final
              installation, expect honest advice, competitive prices, reliable
              workmanship and a friendly, professional service you can trust.
            </p>

            <ul className="mt-7 grid sm:grid-cols-2 gap-3">
              {MISSION_POINTS.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-sm text-gray-800"
                >
                  <span className="mt-0.5 h-5 w-5 rounded-full bg-moffat-navy/10 flex items-center justify-center flex-shrink-0">
                    <Check
                      size={13}
                      strokeWidth={3}
                      className="text-moffat-navy"
                    />
                  </span>
                  <span className="font-medium leading-snug">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-flex items-center gap-3 brand-stripe text-white font-display font-extrabold text-lg px-5 py-3 rounded-md">
              {SITE.microTagline}
            </div>
          </div>

          {/* Right: Who we work with + image */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1631247869033-a8b88c0be391"
                alt="Quality flooring installation"
                className="w-full h-72 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-moffat-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="font-display font-extrabold text-xl">
                  Quality Work • Great Finish • Built To Last
                </p>
                <p className="text-sm text-white/80 mt-1">
                  We treat every property as if it were our own.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
                Who we work with
              </p>
              <h3 className="font-display text-xl font-extrabold text-moffat-navy mt-1">
                Domestic, Commercial & Letting
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {CLIENTS.map((c) => (
                  <span
                    key={c}
                    className="text-sm font-medium text-gray-800 bg-moffat-bg border border-gray-200 rounded-full px-3 py-1.5"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
