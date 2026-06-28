import React from "react";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah J.",
    location: "Durham",
    body:
      "Adam fitted carpets through our whole house — beautiful job, on time, tidy and a really fair price. Couldn't recommend him more.",
  },
  {
    name: "Mark R.",
    location: "Chester-le-Street",
    body:
      "Top quality LVT in the kitchen and lounge. The finish around the stairs is spot on — proper craftsman.",
  },
  {
    name: "Letting Agent",
    location: "Darlington",
    body:
      "We use A.Moffat across all our rentals. Reliable, fast turnarounds and the standard is consistently excellent.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="section-pad bg-moffat-cream relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-script text-3xl text-moffat-red leading-none">
            What customers say
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-moffat-navy mt-3 uppercase">
            Reliable.<br />Professional.<br />Recommended.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={idx}
              data-testid={`testimonial-${idx}`}
              className="relative bg-white border border-moffat-line rounded-sm p-7 hover:shadow-xl transition-shadow"
            >
              <Quote
                size={42}
                className="text-moffat-red/15 absolute top-4 right-4"
                strokeWidth={1.5}
              />
              <div className="flex items-center gap-0.5 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 text-moffat-text text-[15px] leading-relaxed">
                "{t.body}"
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-moffat-line">
                <p className="font-display text-base text-moffat-navy">
                  {t.name.toUpperCase()}
                </p>
                <p className="text-xs text-moffat-muted font-semibold uppercase tracking-widest mt-0.5">
                  {t.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
