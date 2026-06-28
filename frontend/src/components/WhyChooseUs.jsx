import React from "react";
import {
  Ruler,
  Award,
  ShieldCheck,
  Building2,
  KeyRound,
  Sparkles,
  Tag,
  Smile,
} from "lucide-react";
import { REASONS } from "../site.config";

const ICONS = {
  Ruler,
  Award,
  ShieldCheck,
  Building2,
  KeyRound,
  Sparkles,
  Tag,
  Smile,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      data-testid="why-section"
      className="section-pad bg-white border-y border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
            Why choose us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-moffat-navy mt-2 tracking-tight">
            A trusted local name in flooring.
          </h2>
          <p className="mt-3 text-gray-600 text-base sm:text-lg leading-relaxed">
            From your free measure & quotation through to the final
            installation, you can expect honest advice, competitive prices and a
            clean, respectful service.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {REASONS.map(({ label, icon }) => {
            const Icon = ICONS[icon] || ShieldCheck;
            return (
              <div
                key={label}
                data-testid={`reason-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="group bg-moffat-bg hover:bg-white border border-gray-200 hover:border-moffat-navy/20 rounded-xl p-4 md:p-5 text-center transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto h-12 w-12 rounded-full bg-moffat-navy/5 group-hover:bg-moffat-red/10 flex items-center justify-center transition-colors">
                  <Icon
                    size={22}
                    className="text-moffat-navy group-hover:text-moffat-red transition-colors"
                    strokeWidth={2.2}
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-gray-900 leading-tight">
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
