import React from "react";
import { MapPin } from "lucide-react";
import { TOWNS, SITE } from "../site.config";

export default function Coverage() {
  return (
    <section
      id="coverage"
      data-testid="coverage-section"
      className="section-pad bg-moffat-navy text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px), radial-gradient(circle at 70% 60%, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
            Areas we cover
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-2 tracking-tight">
            Proudly serving County Durham & the North East.
          </h2>
          <p className="mt-3 text-white/80 text-base sm:text-lg leading-relaxed">
            Not sure if we cover your area? Just ask — we work right across the
            region.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {TOWNS.map((t) => (
            <div
              key={t}
              data-testid={`coverage-town-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className="group flex items-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-moffat-red/50 rounded-lg px-3.5 py-3 transition-all"
            >
              <MapPin
                size={15}
                className="text-moffat-red flex-shrink-0"
                strokeWidth={2.5}
              />
              <span className="text-sm font-semibold">{t}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6">
          <div className="flex-1">
            <p className="font-display text-xl font-extrabold">
              Outside the list? Still get in touch.
            </p>
            <p className="text-sm text-white/75 mt-1">
              We regularly cover the wider North East — give us a call and we'll
              let you know.
            </p>
          </div>
          <a
            data-testid="coverage-cta"
            href={`tel:${SITE.phoneTel}`}
            className="inline-flex items-center justify-center bg-moffat-red hover:bg-moffat-redDeep text-white font-bold px-6 py-3 rounded-md transition-all hover:-translate-y-0.5"
          >
            Call {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
