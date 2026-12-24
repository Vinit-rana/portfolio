"use client";

import dynamic from "next/dynamic";
import { useTheme } from "@/lib/theme";

const Multiverse = dynamic(() => import("./Multiverse"), { ssr: false });

export function Backdrop() {
  const theme = useTheme();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Multiverse theme={theme} />
    </div>
  );
}
