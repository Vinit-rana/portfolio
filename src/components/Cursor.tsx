"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });
  const [hover, setHover] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const ship = useRef<HTMLDivElement>(null);
  const flame = useRef<SVGGElement>(null);

  useEffect(() => {
    const media = matchMedia("(pointer: fine)");
    const sync = () => setEnabled(media.matches);
    const frame = requestAnimationFrame(sync);
    media.addEventListener("change", sync);

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      setHover(target ? (target.dataset.cursor ?? "") : null);
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    addEventListener("pointermove", onMove);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  useEffect(() => {
    if (!enabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ship.current;
    const fire = flame.current;
    if (!el || !fire) return;

    let px = -200;
    let py = -200;
    let vx = 0;
    let vy = 0;
    let angle = 0;
    let alpha = 0;
    let lastMove = -Infinity;
    let last = performance.now();
    let raf = 0;

    const onMove = () => {
      const now = performance.now();
      if (alpha < 0.05) {
        const a = Math.random() * Math.PI * 2;
        px = x.get() + Math.cos(a) * 160;
        py = y.get() + Math.sin(a) * 160;
        vx = vy = 0;
        angle = a + Math.PI;
      }
      lastMove = now;
    };

    const tick = (now: number) => {
      const k = Math.min((now - last) / 16.67, 3);
      last = now;
      const cx = x.get();
      const cy = y.get();
      const dx = cx - px;
      const dy = cy - py;
      const dist = Math.hypot(dx, dy) || 1;
      const gap = dist - 28;
      vx = vx * Math.pow(0.86, k) + (dx / dist) * gap * 0.02 * k;
      vy = vy * Math.pow(0.86, k) + (dy / dist) * gap * 0.02 * k;
      px += vx * k;
      py += vy * k;

      const speed = Math.hypot(vx, vy);
      const heading = speed > 0.4 ? Math.atan2(vy, vx) : Math.atan2(dy, dx);
      let turn = heading - angle;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      angle += turn * Math.min(1, 0.18 * k);

      alpha += ((now - lastMove < 900 ? 1 : 0) - alpha) * Math.min(1, 0.08 * k);
      const thrust = Math.min(speed / 7, 1);

      el.style.opacity = alpha.toFixed(3);
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${0.85 + alpha * 0.15})`;
      fire.style.transform = `scaleX(${0.35 + thrust * 1.3 + Math.random() * 0.25})`;
      fire.style.opacity = (0.35 + thrust * 0.65).toFixed(2);
      raf = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = hover ? (hover.length ? 84 : 56) : 32;

  return (
    <>
      <div
        ref={ship}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[99] opacity-0 will-change-transform"
      >
        <svg width="32" height="15" viewBox="0 0 46 22" className="overflow-visible drop-shadow-[0_0_6px_rgba(35,213,255,0.55)]">
          <defs>
            <linearGradient id="ship-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#b9c3d6" />
            </linearGradient>
            <linearGradient id="ship-fire" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fff7c2" />
              <stop offset="0.35" stopColor="#ffb13d" />
              <stop offset="0.75" stopColor="#ff5a4f" />
              <stop offset="1" stopColor="#ff3db8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g ref={flame} style={{ transformOrigin: "12px 11px", transformBox: "view-box" }}>
            <path d="M12 7 Q-6 11 12 15 Z" fill="url(#ship-fire)" />
          </g>
          <path d="M16 4 L11 0 L9 0 L12 7 Z" fill="#ff5a4f" />
          <path d="M16 18 L11 22 L9 22 L12 15 Z" fill="#ff5a4f" />
          <path d="M11 6 H30 Q42 6 46 11 Q42 16 30 16 H11 Q13 11 11 6 Z" fill="url(#ship-body)" />
          <path d="M36 7.3 Q42 8.6 46 11 Q42 13.4 36 14.7 Z" fill="#ff5a4f" />
          <circle cx="27" cy="11" r="2.8" fill="#23d5ff" stroke="#0b1020" strokeWidth="1.2" />
          <path d="M11 9.5 H20" stroke="#0b1020" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      </div>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-[100] -mt-1 -ml-1 size-2 rounded-full bg-white mix-blend-difference"
      />
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        animate={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, scale: down ? 0.8 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={`pointer-events-none fixed top-0 left-0 z-[100] grid place-items-center rounded-full border border-white mix-blend-difference ${
          hover !== null ? "bg-white" : ""
        }`}
      >
        {hover ? <span className="font-mono text-[10px] font-bold tracking-widest text-black uppercase">{hover}</span> : null}
      </motion.div>
    </>
  );
}
