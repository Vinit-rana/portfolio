"use client";

import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { profile } from "@/data/profile";
import { INTRO_DELAY } from "@/lib/intro";
import { universes, useActiveUniverse } from "@/lib/universe";
import { ThemeToggle } from "./ThemeToggle";

export function Dock() {
  const active = useActiveUniverse();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const spin = useTransform(scrollYProgress, [0, 1], [0, 720]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0, filter: "blur(8px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{ delay: INTRO_DELAY - 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-4 top-4 z-50 mx-auto overflow-hidden rounded-2xl border border-line bg-card/70 p-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:max-w-fit"
    >
      <div className="flex items-center gap-1">
        <a href="#home" aria-label="Home" className="relative grid size-9 place-items-center">
          <motion.span
            style={{ rotate: spin }}
            className="absolute inset-0 rounded-xl bg-[conic-gradient(from_0deg,var(--coral),#c6ff3d,#23d5ff,#ff3db8,var(--coral))]"
          />
          <span className="absolute inset-[2px] rounded-[10px] bg-navy" />
          <span className="relative font-display text-sm font-bold text-coral">{profile.initials}</span>
        </a>
        <span className="px-2 text-sm font-medium sm:hidden">{universes[active].label}</span>
        <span className="mx-1.5 hidden h-5 w-px bg-line sm:block" />
        <ul className="hidden items-center sm:flex">
          {universes.map((u, i) => (
            <li key={u.id} className="relative">
              {active === i && (
                <motion.span
                  layoutId="dock-active"
                  className="absolute inset-0 rounded-xl bg-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <a
                href={`#${u.id}`}
                className={`relative block px-3.5 py-2 text-sm transition-colors ${
                  active === i ? "text-canvas" : "text-muted hover:text-ink"
                }`}
              >
                {u.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="mx-1.5 hidden h-5 w-px bg-line sm:block" />
        <div className="ml-auto sm:ml-0">
          <ThemeToggle />
        </div>
        <a
          href={profile.resume}
          download
          data-cursor="pdf"
          className="group relative hidden items-center gap-1.5 overflow-hidden rounded-xl bg-coral px-3.5 py-2 text-sm font-medium text-white sm:flex"
        >
          <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-transform duration-300 group-hover:translate-y-0" />
          <span className="relative">Resume</span>
          <svg className="relative" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
          </svg>
        </a>
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-9 place-items-center rounded-xl bg-soft sm:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="grid gap-0.5 overflow-hidden sm:hidden"
          >
            {universes.map((u, i) => (
              <motion.li
                key={u.id}
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className={i === 0 ? "mt-1.5 border-t border-line pt-1.5" : ""}
              >
                <a
                  href={`#${u.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex justify-between rounded-xl px-3 py-2.5 text-sm ${active === i ? "bg-soft text-ink" : "text-muted"}`}
                >
                  {u.label}
                  <span className="font-mono text-[10px] text-faint uppercase">
                    {String(i + 1).padStart(2, "0")} · {u.name}
                  </span>
                </a>
              </motion.li>
            ))}
            <li>
              <a href={profile.resume} download className="block rounded-xl px-3 py-2.5 text-sm text-coral">
                Download resume
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.span
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-coral via-fuchsia-400 to-cyan-300"
      />
    </motion.nav>
  );
}
