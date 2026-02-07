import ScrollReveal from "./ScrollReveal";

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday — Thursday", time: "5:00 PM — 10:00 PM" },
  { day: "Friday — Saturday", time: "5:00 PM — 11:00 PM" },
  { day: "Sunday", time: "5:00 PM — 9:00 PM" },
];

export default function LocationHours() {
  return (
    <section id="contact" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-accent">
            Visit Us
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.2] tracking-[0.01em] text-text-primary md:text-4xl lg:text-5xl">
            Location & Hours
          </h2>
          <div className="gold-divider mx-auto mt-6">
            <span className="text-accent">&#9670;</span>
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Map placeholder */}
          <ScrollReveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded bg-surface">
              <iframe
                title="Restaurant location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215573291255!2d-73.98784492346804!3d40.75797647138543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!1sus!4v1700000000000!5m2!1sen!1sus"
                className="h-full w-full border-0 grayscale invert-[0.85] contrast-[1.2]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          {/* Hours and address */}
          <ScrollReveal delay={200}>
            <div className="flex h-full flex-col justify-center">
              <div className="mb-10">
                <h3 className="mb-4 font-heading text-2xl font-semibold text-text-primary">
                  Hours
                </h3>
                <div className="space-y-3">
                  {hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-center justify-between border-b border-border-subtle pb-3"
                    >
                      <span className="text-text-secondary">{h.day}</span>
                      <span
                        className={`font-body ${
                          h.time === "Closed"
                            ? "text-text-secondary/60"
                            : "text-text-primary"
                        }`}
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="mb-4 font-heading text-2xl font-semibold text-text-primary">
                  Address
                </h3>
                <div className="flex items-start gap-3">
                  <svg
                    className="mt-1 h-5 w-5 shrink-0 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  <div>
                    <p className="text-text-primary">
                      247 West 46th Street
                    </p>
                    <p className="text-text-secondary">
                      New York, NY 10036
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-fit border border-accent px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-accent transition-all duration-300 hover:bg-accent hover:text-primary"
              >
                Get Directions
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
