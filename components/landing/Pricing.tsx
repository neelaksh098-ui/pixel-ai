"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "For trying Pixel out.",
    features: ["Unlimited text chats", "Standard response speed", "Chat history (7 days)", "Community support"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    desc: "For everyday power users.",
    features: [
      "Everything in Free",
      "Priority response speed",
      "Unlimited chat history",
      "Voice input & text-to-speech",
      "Image & file uploads",
    ],
    highlight: true,
  },
  {
    name: "Team",
    price: "$29",
    period: "/user/mo",
    desc: "For teams building together.",
    features: [
      "Everything in Pro",
      "Shared workspaces",
      "Admin controls",
      "SSO & audit logs",
      "Dedicated support",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Simple, honest pricing
          </h2>
          <p className="mt-4 text-white/55">Start free. Upgrade when Pixel earns it.</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-7 ${
                p.highlight ? "glass-strong shadow-glow ring-1 ring-aurora-violet/40" : "glass"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pixel-grad px-3 py-1 text-xs font-semibold text-space-950">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-medium">{p.name}</h3>
              <p className="mt-1 text-sm text-white/50">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold">{p.price}</span>
                <span className="text-sm text-white/45">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                    <Check size={16} className="mt-0.5 shrink-0 text-aurora-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/chat" data-cursor-active>
                <button
                  className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition ${
                    p.highlight
                      ? "bg-pixel-grad text-space-950 hover:brightness-110"
                      : "bg-white/5 text-white ring-1 ring-white/10 hover:bg-white/10"
                  }`}
                >
                  {p.name === "Free" ? "Get started" : `Choose ${p.name}`}
                </button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
