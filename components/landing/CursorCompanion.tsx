"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Pixel's signature visual: a small glowing "companion" orb that trails the
 * cursor and doubles as the custom cursor across the marketing site. It
 * gently scales and brightens over interactive elements, so the brand name
 * ("Pixel") is literally embodied by a small point of light that reacts to
 * you — rather than a generic ring cursor.
 */
export default function CursorCompanion() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 35, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 400, damping: 35, mass: 0.4 });

  const trailX = useSpring(x, { stiffness: 120, damping: 20, mass: 0.8 });
  const trailY = useSpring(y, { stiffness: 120, damping: 20, mass: 0.8 });

  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const isTouch = useRef(false);

  useEffect(() => {
    isTouch.current = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch.current) return;

    document.documentElement.classList.add("pixel-cursor-active");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement;
      setActive(!!target.closest("a, button, [data-cursor-active]"));
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("pixel-cursor-active");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isTouch.current) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999]" style={{ opacity: visible ? 1 : 0 }}>
      {/* Trailing soft glow */}
      <motion.div
        className="absolute rounded-full blur-md"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
          width: active ? 40 : 24,
          height: active ? 40 : 24,
          background: "radial-gradient(circle, rgba(124,111,255,0.55), transparent 70%)",
        }}
        transition={{ width: 0.3, height: 0.3 }}
      />
      {/* Core dot */}
      <motion.div
        className="absolute rounded-full"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: active ? 14 : 8,
          height: active ? 14 : 8,
          background: "linear-gradient(135deg, #7C6FFF, #5EEAD4)",
          boxShadow: "0 0 12px rgba(124,111,255,0.9)",
        }}
        transition={{ width: 0.2, height: 0.2 }}
      />
    </div>
  );
}
