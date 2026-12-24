"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";

export function Marquee({
  items,
  speed = 40,
  rotate = -3,
  variant = "coral",
}: {
  items: readonly string[];
  speed?: number;
  rotate?: number;
  variant?: "coral" | "ink" | "outline";
}) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [-8, 8]);
  const direction = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-25, -50, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = direction.current * (speed / 20) * (delta / 1000);
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    move += direction.current * move * Math.abs(b);
    base.set(base.get() + move);
  });

  const styles = {
    coral: "bg-coral text-white",
    ink: "bg-ink text-canvas",
    outline: "bg-canvas/60 text-ink backdrop-blur-md border-y border-line",
  }[variant];

  const row = [...items, ...items];

  return (
    <div className="relative z-10 -mx-4 overflow-hidden py-6" style={{ transform: `rotate(${rotate}deg)` }}>
      <div className={`${styles} py-4`}>
        <motion.div style={{ x, skewX: skew }} className="flex w-max whitespace-nowrap">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy > 0}>
              {row.map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center font-display text-3xl font-bold tracking-tight uppercase sm:text-5xl">
                  <span className="px-6">{item}</span>
                  <span className="text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
