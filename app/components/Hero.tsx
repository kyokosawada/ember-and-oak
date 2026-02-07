"use client";

export default function Hero() {
  return (
    <section className="grain-overlay relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background image with Ken Burns effect */}
      <div
        className="animate-ken-burns absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
        }}
      />

      {/* Gradient overlays for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p
          className="animate-fade-up mb-4 text-xs font-normal uppercase tracking-[0.3em] text-accent opacity-0"
          style={{ animationDelay: "0.5s" }}
        >
          Est. 2019
        </p>

        <h1
          className="animate-fade-up font-heading text-[2.5rem] font-bold leading-[1.2] tracking-[0.02em] text-text-primary opacity-0 sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.8s" }}
        >
          Ember <span className="text-accent">&</span> Oak
        </h1>

        <div
          className="animate-fade-up opacity-0"
          style={{ animationDelay: "1.1s" }}
        >
          <div className="gold-divider my-6">
            <span className="text-accent">&#9670;</span>
          </div>
        </div>

        <p
          className="animate-fade-up max-w-md text-base font-light tracking-wide text-text-secondary opacity-0 sm:text-lg"
          style={{ animationDelay: "1.4s" }}
        >
          Modern American Fine Dining
        </p>

        <a
          href="#reservations"
          className="animate-fade-up mt-10 border border-accent px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-accent opacity-0 transition-all duration-300 hover:bg-accent hover:text-primary"
          style={{ animationDelay: "1.7s" }}
        >
          Reserve Your Experience
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div
          className="animate-fade-in opacity-0"
          style={{ animationDelay: "2.2s" }}
        >
          <a
            href="#about"
            className="animate-bounce-subtle flex flex-col items-center gap-2 text-text-secondary transition-colors hover:text-accent"
            aria-label="Scroll down"
          >
            <span className="text-[10px] uppercase tracking-[0.2em]">
              Discover
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
