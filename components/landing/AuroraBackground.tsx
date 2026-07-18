"use client";

import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-space-950">
      {/* Base aurora wash */}
      <div className="absolute inset-0 bg-aurora-gradient" />

      {/* Drifting aurora ribbons */}
      <motion.div
        aria-hidden
        className="absolute -top-1/3 left-1/4 h-[60vh] w-[60vw] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(124,111,255,0.35), transparent 70%)" }}
        animate={{ x: [0, 60, -30, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute top-1/3 right-0 h-[50vh] w-[50vw] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(94,234,212,0.25), transparent 70%)" }}
        animate={{ x: [0, -50, 20, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-1/3 h-[55vh] w-[55vw] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(244,114,182,0.2), transparent 70%)" }}
        animate={{ x: [0, 40, -40, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Fine grain noise overlay for depth */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,6,11,0.8)_100%)]" />
    </div>
  );
}
