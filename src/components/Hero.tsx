"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/data/profile";
import { INTRO_DELAY } from "@/lib/intro";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % profile.builds.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-grid overflow-hidden pb-2 align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.builds[index]}
          initial={{ y: "110%", rotate: 4 }}
          animate={{ y: "0%", rotate: 0 }}
          exit={{ y: "-110%", rotate: -4 }}
          transition={{ duration: 0.7, ease }}
          className="col-start-1 row-start-1 bg-gradient-to-r from-coral via-fuchsia-400 to-cyan-300 bg-clip-text whitespace-nowrap text-transparent"
        >
          {profile.builds[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const stickers = [
  { text: "full-stack ✦", className: "bg-coral text-white", style: { top: "18%", right: "8%" }, rotate: 8 },
  { text: "web + mobile", className: "bg-[#c6ff3d] text-black", style: { bottom: "22%", right: "30%" }, rotate: -10 },
  { text: "ships to prod →", className: "bg-ink text-canvas", style: { top: "30%", right: "36%" }, rotate: -4 },
  { text: "AI / LLM", className: "bg-cyan-300 text-black", style: { bottom: "16%", right: "6%" }, rotate: 12 },
];

const letters = "Hi, I'm Vinit.".split("");

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const stickerY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section id="home" ref={ref} className="relative h-[170vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ opacity, y }} className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 xl:pl-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO_DELAY - 0.1, duration: 0.6, ease }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur-md"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-coral" />
            </span>
            universe 01 — origin · {profile.role.toLowerCase()} @ {profile.company}
          </motion.p>

          <h1
            aria-label={`Hi, I'm ${profile.name.split(" ")[0]}. I build ${profile.builds.join(" ")}`}
            className="mt-7 max-w-3xl font-display text-6xl leading-[0.95] font-bold tracking-tighter sm:text-8xl"
          >
            <span aria-hidden className="block">
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0, rotate: 12 }}
                  animate={{ y: "0%", opacity: 1, rotate: 0 }}
                  transition={{ delay: INTRO_DELAY + i * 0.035, duration: 0.7, ease }}
                  className="inline-block whitespace-pre"
                >
                  {ch}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: INTRO_DELAY + 0.4, duration: 0.8, ease }}
              className="block text-muted"
            >
              I build
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: INTRO_DELAY + 0.6 }}
              className="block"
            >
              <RotatingWord />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO_DELAY + 0.7, duration: 0.8, ease }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO_DELAY + 0.85, duration: 0.8, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#work"
              data-cursor="go"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3.5 font-medium text-canvas"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-coral via-fuchsia-500 to-cyan-400 transition-transform duration-500 group-hover:translate-y-0" />
              <span className="relative">Travel to my work</span>
              <span className="relative transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={profile.resume}
              download
              data-cursor="pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/50 px-6 py-3.5 font-medium backdrop-blur-md transition-colors hover:border-ink"
            >
              Download resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="li"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/50 px-5 py-3.5 font-medium backdrop-blur-md transition-colors hover:border-coral hover:text-coral"
            >
              LinkedIn ↗
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: stickerY, opacity }} className="pointer-events-none absolute inset-0 hidden lg:block">
          {stickers.map((s, i) => (
            <motion.div
              key={s.text}
              drag
              dragSnapToOrigin
              data-cursor="drag"
              initial={{ scale: 0, rotate: 0 }}
              animate={{
                scale: 1,
                rotate: s.rotate,
                transition: { delay: INTRO_DELAY + 1 + i * 0.12, type: "spring", stiffness: 260, damping: 14 },
              }}
              whileHover={{ scale: 1.1, rotate: s.rotate * -1 }}
              whileDrag={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
              style={s.style}
              className={`pointer-events-auto absolute cursor-grab rounded-2xl border-2 border-black/80 px-4 py-2 font-display text-lg font-bold shadow-[4px_4px_0_0_rgba(0,0,0,0.85)] active:cursor-grabbing ${s.className}`}
            >
              {s.text}
            </motion.div>
          ))}
        </motion.div>

        <motion.div style={{ opacity }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: INTRO_DELAY + 1.2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="label">scroll to travel</span>
            <span className="h-10 w-px overflow-hidden bg-line">
              <motion.span
                className="block h-1/2 w-px bg-coral"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
