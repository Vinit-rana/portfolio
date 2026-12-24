"use client";

import { motion } from "motion/react";
import { toggleTheme, useTheme } from "@/lib/theme";

const spring = { type: "spring", stiffness: 260, damping: 20 } as const;

export function ThemeToggle() {
  const dark = useTheme() === "dark";

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="grid size-9 place-items-center rounded-xl bg-soft text-ink transition-colors hover:text-coral"
    >
      <motion.svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ rotate: dark ? 40 : 90 }}
        transition={spring}
        aria-hidden
      >
        <mask id="moon-mask">
          <rect width="24" height="24" fill="white" />
          <motion.circle r="9" fill="black" animate={{ cx: dark ? 17 : 30, cy: dark ? 7 : 0 }} transition={spring} />
        </mask>
        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          stroke="none"
          mask="url(#moon-mask)"
          animate={{ r: dark ? 9 : 5 }}
          transition={spring}
        />
        <motion.g animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.4 : 1 }} transition={spring} style={{ originX: "12px", originY: "12px" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${deg} 12 12)`} />
          ))}
        </motion.g>
      </motion.svg>
    </button>
  );
}
