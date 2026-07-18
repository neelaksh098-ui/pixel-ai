"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import FloatingBlobs from "./FloatingBlobs";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32 pb-20">
      <FloatingBlobs />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mx-auto mb-8 flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/70"
        >
          <Sparkles size={12} className="text-aurora-cyan" />
          Created by Neelaksh Naithani
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Meet <span className="text-gradient">Pixel</span>
          <br />
          <span className="text-white/90">your intelligent AI assistant</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-balance text-lg text-white/60"
        >
          The next generation AI assistant — built for thinking, writing, coding,
          and everything in between. Fast, elegant, and unmistakably yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/chat" data-cursor-active>
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-2 rounded-2xl bg-pixel-grad px-7 py-3.5 font-semibold text-space-950 shadow-glow"
            >
              Start chatting free
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.span>
          </Link>
          <a href="#features" data-cursor-active>
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="glass flex items-center gap-2 rounded-2xl px-7 py-3.5 font-medium text-white/85"
            >
              See what it can do
            </motion.span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mx-auto mt-16 flex max-w-lg items-center justify-center gap-8 text-xs text-white/40"
        >
          <span>Streaming responses</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>Voice &amp; vision</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>Private by design</span>
        </motion.div>
      </div>
    </section>
  );
}
