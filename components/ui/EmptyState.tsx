"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const prompts = [
  "Explain quantum entanglement like I'm 12",
  "Write a Python function to dedupe a list",
  "Draft a polite follow-up email",
  "Draw a flowchart for a login system",
];

export default function EmptyState({
  onPick,
}: {
  onPick: (prompt: string) => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-pixel-grad shadow-glow"
      >
        <Sparkles size={28} className="text-space-950" />
      </motion.div>
      <h2 className="font-display text-2xl font-medium">How can Pixel help today?</h2>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        Ask anything, drop in a file, or try one of these to get started.
      </p>

      <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-2.5 sm:grid-cols-2">
        {prompts.map((p) => (
          <button
            key={p}
            onClick={() => onPick(p)}
            className="glass rounded-xl px-4 py-3 text-left text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
