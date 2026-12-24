"use client";

import { useState, useSyncExternalStore, type FormEvent, type PointerEvent, type ReactNode } from "react";
import { motion, useSpring } from "motion/react";
import { profile } from "@/data/profile";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";

type Status = "idle" | "sending" | "sent" | "error";

const clockFormat = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: profile.timezone,
});

function subscribeClock(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

function readClock() {
  return clockFormat.format(new Date());
}

function Magnetic({ children, href }: { children: ReactNode; href: string }) {
  const x = useSpring(0, { stiffness: 180, damping: 14 });
  const y = useSpring(0, { stiffness: 180, damping: 14 });

  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  }

  return (
    <motion.a
      href={href}
      data-cursor="hi!"
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      whileTap={{ scale: 0.92 }}
      className="group relative grid size-40 shrink-0 place-items-center overflow-hidden rounded-full bg-coral font-display text-xl font-bold text-white shadow-[0_0_80px_-10px_var(--coral)] sm:size-48"
    >
      <span className="absolute inset-0 scale-0 rounded-full bg-gradient-to-br from-fuchsia-500 via-coral to-cyan-400 transition-transform duration-500 group-hover:scale-100" />
      <span className="relative">{children}</span>
    </motion.a>
  );
}

const inputClass =
  "rounded-2xl border border-line bg-canvas/50 px-4 py-3 outline-none backdrop-blur placeholder:text-faint focus:border-coral";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const time = useSyncExternalStore(subscribeClock, readClock, () => "");

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer id="contact" className="relative overflow-hidden pt-24">
      <Marquee items={["Let's build something", "Say hi", "Open a portal"]} rotate={2} variant="outline" speed={30} />

      <div className="mx-auto max-w-6xl px-6 pt-20 pb-10 xl:pl-16">
        <div className="grid items-center gap-16 md:grid-cols-[1fr_24rem]">
          <Reveal>
            <p className="label flex items-center gap-2">
              <span className="h-px w-8 bg-coral" />
              universe 06 — signal
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">
              Have a product to build?{" "}
              <span className="bg-gradient-to-r from-coral via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                Let&apos;s ship it.
              </span>
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Magnetic href={`mailto:${profile.email}`}>Say hi →</Magnetic>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <a href={`mailto:${profile.email}`} className="text-lg underline decoration-line underline-offset-8 hover:decoration-coral">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {[
                    { label: "LinkedIn", href: profile.linkedin },
                    { label: "GitHub", href: profile.github },
                    { label: "Resume ↓", href: profile.resume },
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        download={link.href === profile.resume ? true : undefined}
                        className="block rounded-full border border-line bg-card/60 px-4 py-2 text-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:-rotate-2 hover:border-coral hover:bg-coral hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              name="contact"
              onSubmit={onSubmit}
              className="holo-border rounded-[2rem] p-px"
            >
              <div className="grid gap-3 rounded-[calc(2rem-1px)] bg-card/85 p-5 backdrop-blur-lg">
                <p className="font-display text-lg font-bold">Send a transmission</p>
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>
                <input name="name" required placeholder="Your name" className={inputClass} />
                <input name="email" type="email" required placeholder="Email" className={inputClass} />
                <textarea name="message" required rows={4} placeholder="Tell me about the project" className={`resize-none ${inputClass}`} />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-2xl bg-ink px-4 py-3 font-medium text-canvas transition-colors hover:bg-coral hover:text-white disabled:opacity-60"
                >
                  {status === "sending" ? "Transmitting…" : "Send message"}
                </button>
                {status === "sent" && <p className="text-sm text-muted">Signal received — I&apos;ll get back to you soon.</p>}
                {status === "error" && <p className="text-sm text-coral">Something went wrong. Please email me directly.</p>}
              </div>
            </form>
          </Reveal>
        </div>

        <p
          aria-hidden
          className="mt-24 bg-gradient-to-b from-ink/25 to-transparent bg-clip-text text-center font-display text-[20vw] leading-none font-bold tracking-tighter text-transparent select-none xl:text-[15rem]"
        >
          let&apos;s build
        </p>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <p>{time && `${time} IST · local time`}</p>
        </div>
      </div>
    </footer>
  );
}
