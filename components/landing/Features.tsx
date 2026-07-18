"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Mic,
  Image as ImageIcon,
  Code2,
  Sigma,
  GitBranch,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-time streaming",
    desc: "Watch responses form token by token, with the ability to stop or regenerate at any moment.",
    color: "#7C6FFF",
  },
  {
    icon: Mic,
    title: "Voice in, voice out",
    desc: "Talk to Pixel naturally and let it talk back — hands-free conversations, built in.",
    color: "#5EEAD4",
  },
  {
    icon: ImageIcon,
    title: "Sees what you show it",
    desc: "Drag in an image or document and Pixel reads it alongside your question.",
    color: "#F472B6",
  },
  {
    icon: Code2,
    title: "Made for developers",
    desc: "Syntax-highlighted code blocks with one-click copy, in every language you use.",
    color: "#60A5FA",
  },
  {
    icon: Sigma,
    title: "Math that renders",
    desc: "LaTeX equations typeset beautifully — no more reading raw markdown symbols.",
    color: "#FBBF24",
  },
  {
    icon: GitBranch,
    title: "Diagrams on demand",
    desc: "Ask for a flow or sequence diagram and watch Pixel draw it with Mermaid.",
    color: "#7C6FFF",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Everything you need, <span className="text-gradient">nothing you don&apos;t</span>
          </h2>
          <p className="mt-4 text-white/55">
            Pixel is built around the moments that actually matter in a conversation with an AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-6"
            >
              <div
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                style={{ background: f.color }}
              />
              <div
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: `${f.color}22`, color: f.color }}
              >
                <f.icon size={20} />
              </div>
              <h3 className="mb-2 font-display text-lg font-medium">{f.title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
