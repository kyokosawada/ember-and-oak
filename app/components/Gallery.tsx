import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    alt: "Artistically plated dish",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
    alt: "Moody restaurant interior",
    aspect: "aspect-[16/9]",
  },
  {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
    alt: "Craft cocktail with dramatic lighting",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
    alt: "Fine dining appetizer",
    aspect: "aspect-[16/9]",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80",
    alt: "Elegant table setting",
    aspect: "aspect-[16/9]",
  },
  {
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80",
    alt: "Wine cellar ambiance",
    aspect: "aspect-[4/5]",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-accent">
            Gallery
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.2] tracking-[0.01em] text-text-primary md:text-4xl lg:text-5xl">
            The atmosphere
          </h2>
          <div className="gold-divider mx-auto mt-6">
            <span className="text-accent">&#9670;</span>
          </div>
        </ScrollReveal>

        {/* Asymmetric gallery grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div
                className={`group relative overflow-hidden ${img.aspect}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/40" />
                <div className="absolute inset-0 flex items-end p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="text-sm font-normal uppercase tracking-widest text-text-primary">
                    {img.alt}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
