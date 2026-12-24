"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { INTRO_DELAY } from "@/lib/intro";
import { universes, useActiveUniverse } from "@/lib/universe";
import { useScramble } from "@/lib/useScramble";

export function UniverseRail() {
  const active = useActiveUniverse();
  const name = useScramble(universes[active].name.toUpperCase());
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.aside
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: INTRO_DELAY, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex"
    >
      <div className="flex flex-col items-center font-mono text-[10px] tracking-[0.2em] text-muted">
        <span>UNI</span>
        <span>VERSE</span>
      </div>

      <div className="relative h-44 w-px bg-line">
        <motion.div style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-gradient-to-b from-coral via-fuchsia-400 to-cyan-300" />
        <ul className="absolute inset-0 flex flex-col justify-between">
          {universes.map((u, i) => (
            <li key={u.id} className="relative flex -translate-x-1/2 justify-center">
              <a href={`#${u.id}`} aria-label={u.label} className="group relative grid size-4 place-items-center">
                <motion.span
                  animate={{ scale: i === active ? 1 : 0.5 }}
                  className={`size-3 rounded-full border ${i === active ? "border-coral bg-coral shadow-[0_0_16px_var(--coral)]" : "border-muted bg-canvas"}`}
                />
                <span className="pointer-events-none absolute left-6 rounded-full border border-line bg-card/80 px-2.5 py-1 font-mono text-[10px] whitespace-nowrap uppercase opacity-0 backdrop-blur transition-all group-hover:translate-x-1 group-hover:opacity-100">
                  {String(i + 1).padStart(2, "0")} · {u.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-2">
        <motion.span
          key={active}
          initial={{ y: 12, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          className="font-display text-3xl font-bold"
        >
          {String(active + 1).padStart(2, "0")}
        </motion.span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-coral [writing-mode:vertical-rl]">{name}</span>
      </div>
    </motion.aside>
  );
}
