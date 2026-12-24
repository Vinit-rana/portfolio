"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projects, type Project } from "@/data/profile";
import { spotlight } from "@/lib/spotlight";
import { SectionHeader } from "./SectionHeader";

const accents = ["#ff5a4f", "#c6ff3d", "#ff3db8", "#23d5ff", "#ffb13d", "#8b7dff"];

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const accent = accents[index % accents.length];
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index) * 0.04]);
  const dim = useTransform(progress, [index / total, Math.min(1, (index + 1) / total)], [0, index === total - 1 ? 0 : 0.35]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center">
      <motion.article
        style={{ scale, top: `${index * 18}px`, ["--accent" as string]: accent }}
        className="holo-border relative w-full origin-top rounded-[2rem] p-px"
      >
        <div
          onPointerMove={spotlight}
          data-cursor="view"
          className="spotlight relative overflow-hidden rounded-[calc(2rem-1px)] bg-card/85 p-7 backdrop-blur-lg sm:p-10"
        >
          <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-black" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-30 blur-3xl"
            style={{ background: accent }}
          />

          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <span className="text-outline font-display text-7xl leading-none font-bold sm:text-9xl">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-wrap gap-2">
              <span
                className="rounded-full border-2 border-black/80 px-3 py-1 font-mono text-xs font-bold text-black shadow-[3px_3px_0_0_rgba(0,0,0,0.85)]"
                style={{ background: accent }}
              >
                {project.category}
              </span>
              <span className="rounded-full border border-line bg-soft px-3 py-1 font-mono text-xs text-muted">
                {project.role}
              </span>
            </div>
          </div>

          <h3 className="relative mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">{project.name}</h3>
          <p className="relative mt-1 text-muted">{project.tagline}</p>

          <div className="relative mt-8 grid gap-8 lg:grid-cols-[1fr_15rem]">
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {project.features.slice(0, 4).map((f, i) => (
                <div key={f.title} className={i > 1 ? "hidden sm:block" : ""}>
                  <dt className="flex items-center gap-2 font-medium">
                    <span className="size-1.5 rounded-full" style={{ background: accent }} />
                    {f.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">{f.detail}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="label">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-md border border-line bg-soft/70 px-2 py-1 font-mono text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Work() {
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative px-6 pt-28">
      <div className="mx-auto max-w-6xl xl:pl-10">
        <SectionHeader
          kicker="universe 03 — builds"
          title="Selected work"
          description="Platforms, APIs and apps — built end to end, from the first schema to production."
          meta={`${projects.length} projects · web & mobile`}
        />
        <div ref={stack} className="relative">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
