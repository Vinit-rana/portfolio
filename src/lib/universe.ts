"use client";

import { useSyncExternalStore } from "react";

export const universes = [
  { id: "home", label: "Home", name: "Origin" },
  { id: "experience", label: "Experience", name: "Journey" },
  { id: "work", label: "Work", name: "Builds" },
  { id: "skills", label: "Skillset", name: "Toolverse" },
  { id: "about", label: "About me", name: "Human" },
  { id: "contact", label: "Contact", name: "Signal" },
] as const;

let active = 0;
const listeners = new Set<() => void>();

export function getActiveUniverse() {
  return active;
}

function setActive(index: number) {
  if (index === active) return;
  active = index;
  listeners.forEach((l) => l());
  window.dispatchEvent(new CustomEvent("universe-shift", { detail: index }));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useActiveUniverse() {
  return useSyncExternalStore(subscribe, getActiveUniverse, () => 0);
}

export function trackUniverses() {
  const update = () => {
    const probe = innerHeight * 0.45;
    let index = 0;
    universes.forEach((u, i) => {
      const el = document.getElementById(u.id);
      if (el && el.getBoundingClientRect().top <= probe) index = i;
    });
    setActive(index);
  };
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  return () => {
    removeEventListener("scroll", update);
    removeEventListener("resize", update);
  };
}
