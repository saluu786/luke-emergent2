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
  Ruler, Award, ShieldCheck, Building2, KeyRound, Sparkles, Tag, Smile,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      data-testid="why-section"
      className="section-pad bg-moffat-paper"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-script text-3xl text-moffat-red leading-none">
              Why choose us
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-moffat-navy mt-3 uppercase">
              A name you<br />can trust.
            </h2>
            <p className="mt-4 text-base text-moffat-muted leading-relaxed max-w-md">
              From your free measure & quotation through to the final
              installation, expect honest advice, competitive prices and a
              clean, respectful service every single time.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 bg-moffat-navy text-white font-display px-4 py-3 rounded-sm text-sm md:text-base">
              QUALITY • GREAT FINISH • BUILT TO LAST
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3 md:gap-4">
            {REASONS.map(({ label, icon }, idx) => {
              const Icon = ICONS[icon] || ShieldCheck;
              return (
                <div
                  key={label}
                  data-testid={`reason-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className="group bg-white border border-moffat-line rounded-sm p-5 hover:border-moffat-red hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="h-11 w-11 rounded-sm bg-moffat-cream group-hover:bg-moffat-red/10 flex items-center justify-center flex-shrink-0 transition-colors">
                      <Icon
                        size={20}
                        className="text-moffat-navy group-hover:text-moffat-red transition-colors"
                        strokeWidth={2.2}
                      />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-widest text-moffat-muted">
                        {String(idx + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-1 text-[15px] font-bold text-moffat-navy leading-snug">
                        {label}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
