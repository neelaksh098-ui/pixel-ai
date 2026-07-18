"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Pixel replaced three tabs I used to keep open just for quick questions and code snippets.",
    name: "Ananya Rao",
    role: "Frontend Engineer",
  },
  {
    quote:
      "The voice mode is the one I reach for on my commute — it actually feels like a conversation.",
    name: "Marcus Webb",
    role: "Product Designer",
  },
  {
    quote:
      "Diagrams and math rendering inline saved me from exporting to five different tools.",
    name: "Priya Nair",
    role: "Graduate Researcher",
  },
];

export default function Testimonials() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center font-display text-3xl font-medium tracking-tight sm:text-4xl"
        >
          People are talking
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass flex flex-col rounded-2xl p-6"
            >
              <Quote size={22} className="mb-4 text-aurora-violet" />
              <blockquote className="flex-1 text-sm leading-relaxed text-white/70">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pixel-grad text-xs font-semibold text-space-950">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-white/90">{t.name}</div>
                  <div className="text-xs text-white/45">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
