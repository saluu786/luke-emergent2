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
      className="section-pad bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
            What our customers say
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-moffat-navy mt-2 tracking-tight">
            Reliable, professional, recommended.
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5 md:gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={idx}
              data-testid={`testimonial-${idx}`}
              className="relative bg-moffat-bg border border-gray-200 rounded-2xl p-6 md:p-7 hover:shadow-lg transition-shadow"
            >
              <Quote
                size={28}
                className="text-moffat-red/30 absolute top-5 right-5"
              />
              <div className="flex items-center gap-0.5 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 text-gray-800 text-base leading-relaxed">
                "{t.body}"
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-gray-200">
                <p className="font-bold text-moffat-navy">{t.name}</p>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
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
