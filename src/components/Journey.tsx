"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience, profile } from "@/data/profile";
import { spotlight } from "@/lib/spotlight";
import { SectionHeader } from "./SectionHeader";

const ease = [0.22, 1, 0.36, 1] as const;
const roleAccents = ["#23d5ff", "#c6ff3d", "#ff5a4f"];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });
  const beam = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl xl:pl-10">
        <SectionHeader
          kicker="universe 02 — journey"
          title="Career arc"
          description={
            <>
              Three engineering chapters at{" "}
              <a
                href={profile.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-ink underline decoration-coral/60 underline-offset-4 hover:text-coral"
              >
                {profile.company}
              </a>{" "}
              — growing from backend foundations into mobile and end-to-end product ownership.
            </>
          }
          meta={`${profile.totalExperience} · ${profile.location}`}
        />

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-14">
          <div className="absolute top-3 bottom-3 left-2.5 w-px bg-line sm:left-4" />
          <motion.div
            style={{ scaleY: beam }}
            className="absolute top-3 bottom-3 left-2.5 w-[2px] origin-top bg-gradient-to-b from-cyan-300 via-[#c6ff3d] to-coral shadow-[0_0_18px_rgba(35,213,255,0.7)] sm:left-4"
          />

          <ol className="space-y-8">
            {experience.map((item, i) => {
              const accent = roleAccents[i % roleAccents.length];
              return (
                <motion.li
                  key={item.role}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.75, delay: i * 0.08, ease }}
                  className="relative"
                >
                  <span
                    style={{ borderColor: accent, boxShadow: `0 0 18px ${accent}` }}
                    className="absolute top-8 -left-[1.6rem] grid size-4 place-items-center rounded-full border-2 bg-canvas sm:-left-[2.85rem]"
                  >
                    {item.current && (
                      <span className="size-1.5 animate-ping rounded-full" style={{ background: accent }} />
                    )}
                  </span>

                  <div
                    onPointerMove={spotlight}
                    style={{ ["--accent" as string]: accent }}
                    className="spotlight group relative overflow-hidden rounded-3xl border border-line bg-card/75 p-6 backdrop-blur-lg sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full border border-line bg-soft px-3 py-1 font-mono text-xs text-ink">
                          {item.period}
                        </span>
                        {item.current && (
                          <span
                            className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-black uppercase"
                            style={{ background: accent }}
                          >
                            Active
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-muted">{item.location}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{item.role}</h3>
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="li"
                        className="font-mono text-sm text-coral hover:underline"
                      >
                        @ {item.company} ↗
                      </a>
                    </div>

                    <p className="mt-3 max-w-3xl text-muted">{item.summary}</p>

                    <ul className="mt-5 grid gap-2.5 text-sm leading-relaxed text-muted">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-canvas/50 px-3 py-1 font-mono text-xs transition-colors group-hover:border-ink/30"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
