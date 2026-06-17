"use client";

import { useEffect, useState } from "react";

type Props = {
  /** ISO date string, e.g. "2026-05-13T12:00:00+08:00" */
  target: string;
  className?: string;
  size?: "md" | "lg";
  /** Hide when done */
  hideWhenDone?: boolean;
  /** Custom done label */
  doneLabel?: string;
};

type TimeLeft = {
  d: number;
  h: number;
  m: number;
  s: number;
  done: boolean;
};

function calc(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true };
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export default function Countdown({
  target,
  className = "",
  size = "lg",
  hideWhenDone = false,
  doneLabel = "已開賣 · 進入購買",
}: Props) {
  const targetMs = new Date(target).getTime();
  const [t, setT] = useState<TimeLeft>({ d: 0, h: 0, m: 0, s: 0, done: false });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setT(calc(targetMs));
    const iv = setInterval(() => setT(calc(targetMs)), 1000);
    return () => clearInterval(iv);
  }, [targetMs]);

  if (!mounted) {
    // SSR placeholder — keeps layout stable
    return (
      <div className={className} aria-hidden style={{ visibility: "hidden" }}>
        00 00 00 00
      </div>
    );
  }

  if (t.done) {
    if (hideWhenDone) return null;
    return (
      <div
        className={`inline-flex items-center gap-3 ${className}`}
        role="status"
      >
        <span className="inline-block w-2 h-2 rounded-full bg-current animate-pulse" />
        <span className="font-semibold tracking-widish uppercase text-[13px]">
          {doneLabel}
        </span>
      </div>
    );
  }

  const fs =
    size === "lg"
      ? "text-[clamp(44px,9vw,112px)]"
      : "text-[clamp(28px,5vw,56px)]";
  const labelFs = size === "lg" ? "text-[11px]" : "text-[10px]";

  const units = [
    { l: "DAYS", v: t.d, key: "d" },
    { l: "HRS", v: t.h, key: "h" },
    { l: "MIN", v: t.m, key: "m" },
    { l: "SEC", v: t.s, key: "s" },
  ];

  return (
    <div className={`flex items-start gap-3 md:gap-6 ${className}`}>
      {units.map((u, i) => (
        <div key={u.key} className="flex items-start gap-3 md:gap-6">
          <div className="flex flex-col items-center">
            <div
              className={`font-display font-bold ${fs} leading-[0.9] tabular-nums tracking-tighter2`}
            >
              {String(u.v).padStart(2, "0")}
            </div>
            <div
              className={`${labelFs} tracking-widish font-semibold opacity-70 mt-2`}
            >
              {u.l}
            </div>
          </div>
          {i < units.length - 1 && (
            <div
              className={`${fs} font-display font-bold leading-[0.9] opacity-30 select-none`}
              aria-hidden
            >
              :
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
