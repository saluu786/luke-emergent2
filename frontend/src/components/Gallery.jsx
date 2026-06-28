import React, { useState } from "react";
import { X } from "lucide-react";

const POSTERS = [
  {
    url: "https://customer-assets.emergentagent.com/job_flooring-mobile/artifacts/qu81p6xk_cover%20best.png",
    title: "Quality Flooring Fitted To Perfection",
    tag: "Hero",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_flooring-mobile/artifacts/wc7w21g1_Carpets.png",
    title: "Carpets — Supply & Fitting",
    tag: "Carpets",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_flooring-mobile/artifacts/w0nevtqt_domestic.png",
    title: "Domestic & Commercial Work",
    tag: "All Properties",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_flooring-mobile/artifacts/82mm9kk4_damp.png",
    title: "Damp Proof Membranes",
    tag: "Subfloor",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_flooring-mobile/artifacts/80le7s03_Company.png",
    title: "Reliable & Professional Service",
    tag: "About",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_flooring-mobile/artifacts/fjekftos_Qote.png",
    title: "Free Measure & Quotation",
    tag: "Free Quote",
  },
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="section-pad bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
            Our work in pictures
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-moffat-navy mt-2 tracking-tight">
            Bold finishes. Honest service.
          </h2>
          <p className="mt-3 text-gray-600 text-base sm:text-lg leading-relaxed">
            A look at the services we offer across County Durham — tap any
            image to enlarge.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {POSTERS.map((p, idx) => (
            <button
              key={p.url}
              type="button"
              data-testid={`gallery-tile-${idx}`}
              onClick={() => setActive(p)}
              className="group relative overflow-hidden rounded-xl border border-gray-200 bg-moffat-navyDeep aspect-square text-left shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-moffat-red"
            >
              <img
                src={p.url}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center bg-moffat-red text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                  {p.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-display font-extrabold text-base sm:text-lg leading-tight drop-shadow">
                  {p.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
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
            className="max-h-[88vh] max-w-[94vw] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
