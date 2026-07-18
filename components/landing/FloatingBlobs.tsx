"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const BLOB_COLORS = ["#7C6FFF", "#5EEAD4", "#F472B6"];

export default function FloatingBlobs() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        size: 2 + Math.random() * 4,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 6 + Math.random() * 8,
        color: BLOB_COLORS[i % BLOB_COLORS.length],
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Glowing glass blobs */}
      <motion.div
        className="absolute left-[8%] top-[20%] h-24 w-24 rounded-[40%] blur-2xl"
        style={{ background: "rgba(124,111,255,0.5)" }}
        animate={{ y: [0, -24, 0], x: [0, 12, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[12%] top-[35%] h-32 w-32 rounded-[45%] blur-2xl"
        style={{ background: "rgba(94,234,212,0.4)" }}
        animate={{ y: [0, 22, 0], x: [0, -16, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[20%] bottom-[15%] h-20 w-20 rounded-[50%] blur-2xl"
        style={{ background: "rgba(244,114,182,0.35)" }}
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Ambient particle field */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
