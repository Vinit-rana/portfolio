"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeader({
  kicker,
  title,
  description,
  meta,
}: {
  kicker: string;
  title: string;
  description: ReactNode;
  meta?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="label flex items-center gap-2"
        >
          <span className="h-px w-8 bg-coral" />
          {kicker}
        </motion.p>
        <h2 className="mt-4 overflow-hidden font-display text-6xl font-bold tracking-tighter sm:text-8xl">
          <motion.span
            initial={{ y: "100%", skewY: 8 }}
            whileInView={{ y: "0%", skewY: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease }}
            className="block"
          >
            {title}
          </motion.span>
        </h2>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.7, ease }}
        className="max-w-sm"
      >
        <p className="text-muted">{description}</p>
        {meta && <p className="label mt-3">{meta}</p>}
      </motion.div>
    </div>
  );
}
