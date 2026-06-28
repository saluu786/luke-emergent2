import React from "react";
import { MapPin, Phone } from "lucide-react";
import { TOWNS, SITE } from "../site.config";

/* OpenStreetMap embed centered on Durham showing County Durham + surrounding North East.
   marker pin at Durham city. */
const OSM_BBOX = "-2.05,54.45,-0.95,55.10";
const OSM_MARKER = "54.7753,-1.5849";
const OSM_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${OSM_BBOX}&layer=mapnik&marker=${OSM_MARKER}`;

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
              Proudly serving
              <br />
              <span className="text-moffat-red">County Durham</span>
              <br />
              &amp; the North East.
            </h2>
            <p className="mt-5 text-white/75 text-base leading-relaxed max-w-md">
              Based in County Durham — we cover roughly a{" "}
              <strong className="text-white">30 mile radius</strong> across the
              North East for homes, landlords and businesses.
            </p>
            <a
              data-testid="coverage-cta"
              href={`tel:${SITE.phoneTel}`}
              className="mt-7 inline-flex items-center gap-2 bg-moffat-red hover:bg-moffat-redDeep text-white font-bold px-6 py-3.5 rounded-sm transition-all hover:-translate-y-0.5"
            >
              <Phone size={16} strokeWidth={2.8} />
              CALL US TODAY
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {/* Map card */}
            <div
              data-testid="coverage-map"
              className="relative rounded-sm overflow-hidden border-2 border-white/15 shadow-2xl bg-white"
            >
              <div className="relative aspect-[16/10] w-full">
                <iframe
                  title="A.Moffat Flooring coverage area"
                  src={OSM_SRC}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                />
                {/* Decorative coverage radius circle overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: "62%",
                    aspectRatio: "1 / 1",
                    border: "3px dashed rgba(229, 28, 36, 0.85)",
                    boxShadow:
                      "0 0 0 9999px rgba(13, 31, 78, 0.25)",
                  }}
                />
                {/* Centre pin */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                >
                  <div className="bg-moffat-red text-white text-[10px] font-display tracking-widest px-2 py-0.5 rounded-sm shadow">
                    DURHAM
                  </div>
                  <div className="w-3 h-3 bg-moffat-red rounded-full border-2 border-white shadow mt-0.5" />
                </div>
              </div>

              {/* Legend */}
              <div className="bg-white text-moffat-navy px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-3 w-3 rounded-full bg-moffat-red border-2 border-white shadow-sm" />
                  <span className="font-bold">Base — Durham</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-3 w-5 border-t-2 border-dashed"
                    style={{ borderColor: "rgba(229,28,36,0.85)" }}
                  />
                  <span className="font-semibold text-moffat-muted">
                    ~30 mile coverage radius
                  </span>
                </div>
                <a
                  href="https://www.openstreetmap.org/?mlat=54.7753&mlon=-1.5849#map=9/54.78/-1.58"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex text-[11px] font-bold uppercase tracking-wider text-moffat-red hover:underline"
                >
                  Open full map →
                </a>
              </div>
            </div>

            {/* Towns grid */}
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
