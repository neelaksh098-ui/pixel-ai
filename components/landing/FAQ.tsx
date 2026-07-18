"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is my data private?",
    a: "Your conversations are stored locally in your browser by default. When you send a message, only that conversation is forwarded through our secure backend proxy to generate a response — your API keys and credentials never touch the browser.",
  },
  {
    q: "Can I use Pixel on mobile?",
    a: "Yes. Pixel is fully responsive, including a collapsible sidebar and touch-friendly controls for chat history, voice input, and settings.",
  },
  {
    q: "Does Pixel support code and math?",
    a: "Pixel renders syntax-highlighted code blocks with one-click copy, LaTeX math via KaTeX, and diagrams via Mermaid — all inline in the chat.",
  },
  {
    q: "Can I export my conversations?",
    a: "Yes — export any conversation as a JSON file from the chat sidebar, and import it back in later or on another device.",
  },
  {
    q: "What happens if I hit the free plan's limits?",
    a: "You'll see a clear notice in-app with the option to upgrade to Pro for higher throughput and priority response speed.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center font-display text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Frequently asked questions
        </motion.h2>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass overflow-hidden rounded-2xl"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                aria-expanded={open === i}
                data-cursor-active
              >
                <span className="font-medium text-white/90">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 180 : 0 }}>
                  <ChevronDown size={18} className="text-white/50" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-white/55">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
