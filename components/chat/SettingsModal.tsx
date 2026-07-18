"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Moon, Sun, Monitor, Volume2, Type } from "lucide-react";
import { usePixelStore } from "@/lib/store";
import { ThemeMode } from "@/lib/types";

export default function SettingsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { settings, updateSettings } = usePixelStore();

  const themeOptions: { value: ThemeMode; icon: typeof Sun; label: string }[] = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Monitor, label: "System" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="glass-strong fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl p-6 shadow-glow"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 id="settings-title" className="font-display text-lg font-medium">
                Settings
              </h2>
              <button onClick={onClose} aria-label="Close settings" className="rounded-lg p-1.5 hover:bg-white/10">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-white/40">
                  Theme
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateSettings({ theme: opt.value })}
                      className={`flex flex-col items-center gap-1.5 rounded-xl py-3 text-xs transition ${
                        settings.theme === opt.value
                          ? "bg-pixel-grad text-space-950 font-medium"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                    >
                      <opt.icon size={16} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-white/40">
                  <Type size={12} className="mr-1 inline" />
                  Message text size
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["sm", "md", "lg"] as const).map((size) => (
                    <button
                      key={size}
                      onClick={() => updateSettings({ fontSize: size })}
                      className={`rounded-xl py-2.5 text-xs uppercase transition ${
                        settings.fontSize === size
                          ? "bg-pixel-grad text-space-950 font-medium"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <Volume2 size={16} />
                  Sound effects
                </div>
                <Toggle
                  checked={settings.soundEffects}
                  onChange={(v) => updateSettings({ soundEffects: v })}
                />
              </div>
            </div>

            <p className="mt-6 text-center text-[11px] text-white/30">
              Pixel — created by Neelaksh Naithani
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-pixel-grad" : "bg-white/15"}`}
      role="switch"
      aria-checked={checked}
    >
      <motion.span
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
      />
    </button>
  );
}
