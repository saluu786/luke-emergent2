import React, { useState, useEffect } from "react";
import { X, Maximize2 } from "lucide-react";
import { BRAND_POSTERS } from "../site.config";

const POSTERS = [
  { url: BRAND_POSTERS.cover, title: "Quality Flooring Fitted To Perfection", tag: "Hero" },
  { url: BRAND_POSTERS.carpets, title: "Carpets — Supply & Fitting", tag: "Carpets" },
  { url: BRAND_POSTERS.domestic, title: "Domestic & Commercial Work", tag: "All Properties" },
  { url: BRAND_POSTERS.damp, title: "Damp Proof Membranes", tag: "Subfloor" },
  { url: BRAND_POSTERS.company, title: "Reliable & Professional Service", tag: "About" },
  { url: BRAND_POSTERS.quote, title: "Free Measure & Quotation", tag: "Free Quote" },
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="section-pad bg-moffat-paper"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="font-script text-3xl text-moffat-red leading-none">
              Our work in pictures
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-moffat-navy mt-3 uppercase">
              Bold finishes.<br />Honest service.
            </h2>
          </div>
          <p className="text-moffat-muted text-base md:text-right max-w-sm">
            Tap any image to enlarge. A look at the services we offer across
            County Durham.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {POSTERS.map((p, idx) => (
            <button
              key={p.url}
              type="button"
              data-testid={`gallery-tile-${idx}`}
              onClick={() => setActive(p)}
              className="group relative overflow-hidden rounded-sm border border-moffat-line bg-moffat-navy aspect-square text-left shadow-md hover:shadow-2xl transition-all hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-moffat-red"
            >
              <img
                src={p.url}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute top-3 left-3">
                <span className="font-display text-white text-[11px] tracking-widest bg-moffat-red px-2.5 py-1 rounded-sm">
                  {p.tag}
                </span>
              </div>
              <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 text-moffat-navy inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={14} strokeWidth={2.5} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-float-up"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            data-testid="gallery-lightbox-close"
            className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center"
            onClick={(e) => {
              e.stopPropagation();
              setActive(null);
            }}
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <img
            src={active.url}
            alt={active.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[94vw] object-contain rounded-md shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
