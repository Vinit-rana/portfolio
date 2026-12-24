"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { educationList, languages, profile, projects } from "@/data/profile";

const facts = [
  { value: String(projects.length).padStart(2, "0"), label: "Products shipped" },
  { value: "3 Roles", label: "@ 4TYSIX App Labs" },
  { value: "Web + Mobile", label: "Platforms" },
  { value: "800+", label: "LinkedIn followers" },
];

const highlight = new Set(["real-time", "payments,", "AI/LLM", "Docker,", "CI/CD,"]);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.25em] inline-block ${highlight.has(word) ? "text-coral" : ""}`}>
      {word}
    </motion.span>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = profile.bio.split(" ");
  const cardRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const cardY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" className="relative px-6">
      <div ref={ref} className="relative h-[260vh]">
        <div className="sticky top-0 flex h-[100svh] items-center">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[16rem_1fr] xl:pl-10">
            <motion.div style={{ rotate: cardRotate, y: cardY }} className="holo-border mx-auto w-56 rounded-[2rem] p-px md:w-full">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[calc(2rem-1px)] bg-navy p-6 text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,90,79,0.45),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(35,213,255,0.35),transparent_50%)]" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
                    <span>Universe 05</span>
                    <span>ID · VR</span>
                  </div>
                  <span className="font-display text-8xl font-bold tracking-tighter text-coral">{profile.initials}</span>
                  <div>
                    <p className="font-display text-xl font-bold">{profile.name}</p>
                    <p className="text-sm text-white/60">{profile.role}</p>
                    <p className="mt-1 font-mono text-[11px] text-white/45">{profile.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div>
              <p className="label flex items-center gap-2">
                <span className="h-px w-8 bg-coral" />
                universe 05 — human
              </p>
              <p className="mt-6 font-display text-2xl leading-snug font-semibold tracking-tight sm:text-4xl">
                {words.map((word, i) => (
                  <Word
                    key={i}
                    word={word}
                    progress={scrollYProgress}
                    range={[(i / words.length) * 0.8, (i / words.length) * 0.8 + 0.08]}
                  />
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl pb-24 xl:pl-10">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-card/60 backdrop-blur-lg sm:grid-cols-4">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`p-6 ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""} ${i === 1 ? "border-t-0 border-l" : ""}`}
            >
              <p className="font-display text-xl font-bold sm:text-3xl">{f.value}</p>
              <p className="label mt-2">{f.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_20rem]">
          <div className="rounded-3xl border border-line bg-card/60 p-6 backdrop-blur-lg">
            <p className="label">Education</p>
            <ol className="mt-4 space-y-5">
              {educationList.map((edu) => (
                <li key={edu.short} className="border-l-2 border-coral/60 pl-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-coral">{edu.short}</span>
                    <span className="font-mono text-xs text-muted">{edu.period}</span>
                  </div>
                  <p className="mt-1 font-display text-lg font-semibold">{edu.degree}</p>
                  <p className="text-sm text-muted">
                    {edu.college} · {edu.university}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">{profile.summary}</p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-line bg-card/60 p-6 backdrop-blur-lg">
            <div>
              <p className="label">Languages</p>
              <ul className="mt-4 space-y-3">
                {languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between border-b border-line pb-2.5 last:border-none last:pb-0">
                    <span className="font-medium">{lang.name}</span>
                    <span className="font-mono text-xs text-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-soft/70 p-4">
              <p className="label">LinkedIn</p>
              <p className="mt-1.5 text-sm text-muted">{profile.linkedinNetwork}</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="li"
                className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-coral hover:underline"
              >
                linkedin.com/in/vinit-rana ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
