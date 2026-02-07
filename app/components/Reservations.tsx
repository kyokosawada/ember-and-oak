"use client";

import { useState, type FormEvent } from "react";
import ScrollReveal from "./ScrollReveal";

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reservations" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-12">
        <ScrollReveal className="text-center">
          <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-accent">
            Reservations
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.2] tracking-[0.01em] text-text-primary md:text-4xl lg:text-5xl">
            Reserve your table
          </h2>
          <div className="gold-divider mx-auto mt-6">
            <span className="text-accent">&#9670;</span>
          </div>
          <p className="mx-auto mt-6 max-w-lg text-base text-text-secondary">
            Join us for an unforgettable evening. For parties of 8 or more,
            please call us directly.
          </p>
        </ScrollReveal>

        {submitted ? (
          <ScrollReveal>
            <div className="mt-12 rounded border border-accent/30 bg-surface p-12 text-center">
              <div className="mb-4 text-4xl text-accent">&#10003;</div>
              <h3 className="font-heading text-2xl font-bold text-text-primary">
                Thank you
              </h3>
              <p className="mt-2 text-text-secondary">
                Your reservation request has been received. We&apos;ll confirm via
                email within 24 hours.
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal delay={200}>
            <form
              onSubmit={handleSubmit}
              className="mt-12 rounded border border-border-subtle bg-surface p-8 md:p-12"
            >
              <div className="grid gap-6 md:grid-cols-2">
                {/* Name */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full border border-border-subtle bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full border border-border-subtle bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full border border-border-subtle bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                    placeholder="(555) 000-0000"
                  />
                </div>

                {/* Date */}
                <div>
                  <label
                    htmlFor="date"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    className="w-full border border-border-subtle bg-secondary px-4 py-3 text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                  />
                </div>

                {/* Time */}
                <div>
                  <label
                    htmlFor="time"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Time
                  </label>
                  <select
                    id="time"
                    required
                    className="w-full border border-border-subtle bg-secondary px-4 py-3 text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                  >
                    <option value="">Select time</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="21:30">9:30 PM</option>
                  </select>
                </div>

                {/* Party size */}
                <div>
                  <label
                    htmlFor="guests"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Party Size
                  </label>
                  <select
                    id="guests"
                    required
                    className="w-full border border-border-subtle bg-secondary px-4 py-3 text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                  >
                    <option value="">Guests</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="7">7 Guests</option>
                  </select>
                </div>

                {/* Special requests */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="requests"
                    className="mb-2 block text-xs font-normal uppercase tracking-[0.15em] text-text-secondary"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="requests"
                    rows={3}
                    className="w-full resize-none border border-border-subtle bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors duration-300"
                    placeholder="Dietary restrictions, celebrations, seating preferences..."
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-8 w-full bg-accent py-4 text-sm font-semibold uppercase tracking-[0.15em] text-primary transition-all duration-300 hover:bg-accent-light"
              >
                Request Reservation
              </button>

              <p className="mt-4 text-center text-xs text-text-secondary">
                Or call us at{" "}
                <a
                  href="tel:+15551234567"
                  className="text-accent transition-colors hover:text-accent-light"
                >
                  (555) 123-4567
                </a>
              </p>
            </form>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
