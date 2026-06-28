import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "../site.config";

const FULL_LIST = [
  "Carpet Supply & Fitting",
  "Lino & Vinyl Supply & Fitting",
  "LVT Supply & Fitting",
  "Carpet Tile Installation",
  "Safety Flooring Installation",
  "Stair Carpets & Runners",
  "Floor Screeding",
  "Floor Preparation",
  "Subfloor Repairs & Levelling",
  "Damp Proof Membranes (DPM)",
  "Uplift & Disposal of Old Flooring",
  "Insurance Work",
];

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="section-pad"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 max-w-3xl md:max-w-none">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
              Products & Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-moffat-navy mt-2 tracking-tight">
              A complete flooring solution,
              <br className="hidden md:block" />
              start to finish.
            </h2>
          </div>
          <p className="text-gray-600 text-base max-w-md md:text-right">
            No job too big or too small — from a single room to full property
            refurbishments, new builds and commercial fit-outs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((s, idx) => (
            <article
              key={s.key}
              data-testid={`service-card-${s.key}`}
              className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-moffat-navy/30 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-moffat-navy/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center bg-moffat-red text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-display text-xl font-extrabold text-moffat-navy">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {s.blurb}
                </p>
                <a
                  href="#quote"
                  data-testid={`service-card-cta-${s.key}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-moffat-red group/cta"
                >
                  Get a free quote
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover/cta:translate-x-1"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 bg-moffat-navy text-white rounded-2xl p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">
            We also offer
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {FULL_LIST.map((item) => (
              <span
                key={item}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
