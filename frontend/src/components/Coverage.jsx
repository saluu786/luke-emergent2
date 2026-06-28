import React from "react";
import { MapPin, Phone } from "lucide-react";
import { TOWNS, SITE } from "../site.config";

export default function Coverage() {
  return (
    <section
      id="coverage"
      data-testid="coverage-section"
      className="section-pad bg-moffat-navy text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #ffffff 1.5px, transparent 1.5px), radial-gradient(circle at 70% 60%, #ffffff 1.5px, transparent 1.5px)",
          backgroundSize: "44px 44px, 64px 64px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-script text-3xl text-moffat-red leading-none">
              Areas we cover
            </p>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 uppercase leading-[0.95]">
              Proudly serving<br />
              <span className="text-moffat-red">County Durham</span><br />
              & the North East.
            </h2>
            <p className="mt-5 text-white/75 text-base leading-relaxed max-w-md">
              Not sure if we cover your area? Just ask — we work right across
              the region for homes, landlords and businesses.
            </p>
            <a
              data-testid="coverage-cta"
              href={`tel:${SITE.phoneTel}`}
              className="mt-7 inline-flex items-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold px-6 py-3.5 rounded-sm transition-all hover:-translate-y-0.5"
            >
              <Phone size={16} strokeWidth={2.8} />
              Call {SITE.phone}
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TOWNS.map((t) => (
                <div
                  key={t}
                  data-testid={`coverage-town-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className="group flex items-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-moffat-red rounded-sm px-3.5 py-3 transition-all"
                >
                  <MapPin
                    size={14}
                    className="text-moffat-red flex-shrink-0"
                    strokeWidth={2.8}
                  />
                  <span className="text-sm font-semibold">{t}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 bg-moffat-red text-white font-display rounded-sm px-3.5 py-3 text-sm">
                + MANY MORE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
