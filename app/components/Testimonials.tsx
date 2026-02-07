"use client";

import { useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote:
      "An extraordinary culinary journey. Every course was a masterpiece of flavor and presentation.",
    source: "The New York Times",
    stars: 5,
  },
  {
    quote:
      "Ember & Oak redefines what modern American fine dining can be. Intimate, bold, and utterly unforgettable.",
    source: "Michelin Guide",
    stars: 5,
  },
  {
    quote:
      "From the amuse-bouche to the final petits fours, every detail was impeccable. A truly transcendent experience.",
    source: "James Beard Foundation",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-accent"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-12">
        <ScrollReveal>
          <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-accent">
            Press & Acclaim
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.2] tracking-[0.01em] text-text-primary md:text-4xl lg:text-5xl">
            What they&apos;re saying
          </h2>
          <div className="gold-divider mx-auto mt-6">
            <span className="text-accent">&#9670;</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative mt-16 min-h-[200px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                  i === active
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <StarRating count={t.stars} />
                <blockquote className="mt-8 text-center">
                  <p className="font-heading text-xl italic leading-relaxed text-text-primary md:text-2xl lg:text-3xl">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>
                <cite className="mt-6 block text-sm font-normal not-italic uppercase tracking-[0.15em] text-accent">
                  — {t.source}
                </cite>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="mt-12 flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent ${
                  i === active ? "w-8 bg-accent" : "w-2 bg-border-subtle"
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
