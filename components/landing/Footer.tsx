"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative px-6 pb-10 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-strong mx-auto mb-16 max-w-4xl rounded-3xl px-8 py-14 text-center shadow-glow"
      >
        <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          Ready to meet <span className="text-gradient">Pixel</span>?
        </h3>
        <p className="mx-auto mt-4 max-w-md text-white/55">
          No credit card required. Start a conversation in seconds.
        </p>
        <Link href="/chat" data-cursor-active>
          <motion.span
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-block rounded-2xl bg-pixel-grad px-8 py-3.5 font-semibold text-space-950"
          >
            Try Pixel free
          </motion.span>
        </Link>
      </motion.div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pixel-grad">
            <Sparkles size={14} className="text-space-950" />
          </span>
          <span className="font-display text-sm font-medium text-white/70">
            Pixel — created by Neelaksh Naithani
          </span>
        </div>

        <div className="flex items-center gap-5 text-white/40">
          <a href="#" aria-label="GitHub" data-cursor-active className="hover:text-white/80">
            <Github size={18} />
          </a>
          <a href="#" aria-label="Twitter" data-cursor-active className="hover:text-white/80">
            <Twitter size={18} />
          </a>
          <a href="#" aria-label="LinkedIn" data-cursor-active className="hover:text-white/80">
            <Linkedin size={18} />
          </a>
        </div>

        <p className="text-xs text-white/35">
          © {new Date().getFullYear()} Pixel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
