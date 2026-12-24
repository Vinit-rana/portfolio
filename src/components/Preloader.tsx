"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";

const TARGET = 18;
const title = "Entering Vinit's Universe".split(" ");

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("entered")) {
      const frame = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(frame);
    }
    const controls = animate(0, TARGET, {
      duration: 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        sessionStorage.setItem("entered", "1");
        setTimeout(() => setVisible(false), 450);
      },
    });
    return () => controls.stop();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-6 overflow-hidden bg-[#05060b] text-white"
        >
          <div
            aria-hidden
            className="absolute size-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(35,213,255,0.25),rgba(255,90,79,0.12)_45%,transparent_70%)] blur-2xl"
          />

          <h2 className="relative flex flex-wrap justify-center gap-x-3 px-6 text-center font-display text-3xl font-bold tracking-tight sm:text-5xl">
            {title.map((word, i) => (
              <span key={word} className="overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block ${
                    word === "Universe"
                      ? "bg-gradient-to-r from-coral via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <p className="relative font-display text-[9rem] leading-none font-bold tabular-nums sm:text-[12rem]">
            {String(count).padStart(2, "0")}
          </p>

          <div className="relative h-px w-56 overflow-hidden bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-coral via-fuchsia-400 to-cyan-300"
              style={{ width: `${(count / TARGET) * 100}%` }}
            />
          </div>
          <p className="relative font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
            calibrating orbit · {String(count).padStart(2, "0")}/{TARGET}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
