"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Menu, X } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled ? "glass-strong shadow-glass" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2" data-cursor-active>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-pixel-grad">
            <Sparkles size={16} className="text-space-950" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Pixel</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor-active
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/chat"
            data-cursor-active
            className="rounded-xl bg-white/5 px-4 py-2 text-sm font-medium text-white/90 ring-1 ring-white/10 transition hover:bg-white/10"
          >
            Sign in
          </Link>
          <Link
            href="/chat"
            data-cursor-active
            className="rounded-xl bg-pixel-grad px-4 py-2 text-sm font-semibold text-space-950 shadow-glow transition hover:brightness-110"
          >
            Try Pixel free
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-cursor-active
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute left-4 right-4 top-20 flex flex-col gap-4 rounded-2xl p-6 md:hidden"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-white/80">
              {l.label}
            </a>
          ))}
          <Link href="/chat" className="rounded-xl bg-pixel-grad px-4 py-2 text-center font-semibold text-space-950">
            Try Pixel free
          </Link>
        </motion.div>
      )}
    </motion.header>
  );
}
