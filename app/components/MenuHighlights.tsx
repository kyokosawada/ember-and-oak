"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  label: string;
  items: MenuItem[];
}

const menuCategories: MenuCategory[] = [
  {
    label: "Starters",
    items: [
      {
        name: "Seared foie gras",
        description:
          "Caramelized fig, brioche crumble, aged balsamic reduction",
        price: "32",
      },
      {
        name: "Yellowtail crudo",
        description: "Yuzu kosho, radish, shiso, toasted sesame oil",
        price: "28",
      },
      {
        name: "Burrata",
        description:
          "Heirloom tomato, basil oil, smoked fleur de sel, grilled sourdough",
        price: "24",
      },
      {
        name: "Lobster bisque",
        description: "Cognac cream, chive oil, micro celery",
        price: "22",
      },
    ],
  },
  {
    label: "Mains",
    items: [
      {
        name: "Dry-aged ribeye",
        description:
          "45-day aged, bone marrow butter, charred broccolini, truffle jus",
        price: "68",
      },
      {
        name: "Pan-roasted halibut",
        description:
          "Saffron bouillabaisse, fennel, fingerling potato, rouille",
        price: "52",
      },
      {
        name: "Duck breast",
        description:
          "Cherry gastrique, sweet potato purée, wilted Swiss chard",
        price: "48",
      },
      {
        name: "Wild mushroom risotto",
        description:
          "Porcini, chanterelle, truffle oil, aged Parmigiano-Reggiano",
        price: "38",
      },
    ],
  },
  {
    label: "Desserts",
    items: [
      {
        name: "Dark chocolate soufflé",
        description: "Valrhona 70%, crème anglaise, gold leaf",
        price: "18",
      },
      {
        name: "Crème brûlée",
        description: "Madagascar vanilla bean, caramelized sugar, shortbread",
        price: "16",
      },
      {
        name: "Poached pear",
        description: "Red wine, cinnamon, mascarpone cream, candied walnut",
        price: "16",
      },
      {
        name: "Cheese selection",
        description:
          "Three artisanal cheeses, honeycomb, fig compote, lavosh",
        price: "24",
      },
    ],
  },
];

export default function MenuHighlights() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="menu" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <ScrollReveal className="text-center">
          <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-accent">
            The Menu
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.2] tracking-[0.01em] text-text-primary md:text-4xl lg:text-5xl">
            A taste of what awaits
          </h2>
          <div className="gold-divider mx-auto mt-6">
            <span className="text-accent">&#9670;</span>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal delay={200}>
          <div className="mt-12 flex justify-center gap-1">
            {menuCategories.map((cat, i) => (
              <button
                key={cat.label}
                onClick={() => setActiveTab(i)}
                className={`px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-secondary ${
                  activeTab === i
                    ? "border-b-2 border-accent text-accent"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Menu items */}
        <div className="mt-12 space-y-0">
          {menuCategories[activeTab].items.map((item, i) => (
            <ScrollReveal key={item.name} delay={i * 100}>
              <div className="group border-b border-border-subtle py-6 transition-colors duration-300">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-heading text-lg font-semibold text-text-primary transition-colors duration-300 group-hover:text-accent md:text-xl">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-body text-lg tabular-nums text-accent">
                    ${item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={500}>
          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-block border border-accent px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-accent transition-all duration-300 hover:bg-accent hover:text-primary"
            >
              View Full Menu
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
