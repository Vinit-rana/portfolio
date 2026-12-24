"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { skills } from "@/data/profile";
import { spotlight } from "@/lib/spotlight";
import { SectionHeader } from "./SectionHeader";

const spans = ["sm:col-span-2", "", "", "", "sm:col-span-2", "", "sm:col-span-2", "", ""];

function TiltCard({ children, className, index }: { children: ReactNode; className?: string; index: number }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    spotlight(e);
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={`spotlight group relative overflow-hidden rounded-3xl border border-line bg-card/70 p-6 backdrop-blur-lg ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

export function Skills() {
  const total = skills.reduce((n, s) => n + s.items.length, 0);

  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl xl:pl-10">
        <SectionHeader
          kicker="universe 04 — toolverse"
          title="Skillset"
          description="Comfortable at every layer — interface, API, data, real-time, and the pipeline that ships it."
          meta={`${skills.length} areas · ${total} tools`}
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <TiltCard key={group.group} index={i} className={spans[i]}>
              <div className="flex items-center justify-between">
                <p className="label">{group.group}</p>
                <span className="font-display text-sm font-bold text-faint transition-colors group-hover:text-coral">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-canvas/40 px-3 py-1 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:-rotate-2 hover:border-coral hover:bg-coral hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
