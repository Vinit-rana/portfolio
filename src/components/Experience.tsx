"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { trackUniverses } from "@/lib/universe";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export function Experience() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced ? null : new Lenis({ autoRaf: true, lerp: 0.09 });
    const stop = trackUniverses();

    const onClick = (e: MouseEvent) => {
      if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      const top = id === "home" ? 0 : target.getBoundingClientRect().top + scrollY - 40;
      const distance = Math.abs(top - scrollY);
      const root = document.documentElement;
      root.classList.add("traveling");
      lenis.scrollTo(top, {
        duration: Math.min(3.2, 1.1 + distance / 5500),
        easing: easeInOutCubic,
        lock: true,
        force: true,
        onComplete: () => root.classList.remove("traveling"),
      });
      history.replaceState(null, "", `#${id}`);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      stop();
      lenis?.destroy();
    };
  }, []);

  return null;
}
