import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <ScrollReveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                alt="Chef preparing a dish"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
          </ScrollReveal>

          {/* Text */}
          <div>
            <ScrollReveal>
              <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-accent">
                Our Philosophy
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="font-heading text-3xl font-bold leading-[1.2] tracking-[0.01em] text-text-primary md:text-4xl lg:text-5xl">
                A culinary journey rooted in tradition
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="gold-divider my-8 justify-start">
                <span className="text-accent">&#9670;</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="mb-6 text-base leading-relaxed text-text-secondary">
                At Ember & Oak, we believe that exceptional dining is more than a
                meal — it&apos;s a conversation between the land and the table. Chef
                Isabella Torres draws from her travels through the countryside
                kitchens of France, the bustling markets of Tokyo, and the
                farmsteads of the American heartland.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p className="mb-8 text-base leading-relaxed text-text-secondary">
                Every dish is crafted with seasonal ingredients sourced from local
                farms and artisan producers, honoring the integrity of each element
                while pushing the boundaries of modern American cuisine.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <blockquote className="border-l-2 border-accent pl-6">
                <p className="font-heading text-xl italic leading-relaxed text-text-primary md:text-2xl">
                  &ldquo;We don&apos;t just cook food. We tell the story of the
                  seasons, one plate at a time.&rdquo;
                </p>
                <cite className="mt-4 block text-sm font-normal not-italic tracking-wide text-accent">
                  — Chef Isabella Torres
                </cite>
              </blockquote>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
