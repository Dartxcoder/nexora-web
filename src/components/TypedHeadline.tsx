"use client";
import { useEffect, useState } from "react";

const first = "Technology built ";
const second = "around your business.";
const full = first + second;

export default function TypedHeadline() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setCount(full.length);
    if (count >= full.length) return;
    const timer = setTimeout(() => setCount(count + 1), 65); // smaller number = faster
    return () => clearTimeout(timer);
  }, [count]);

  const cursor = (
    <span className="relative">
      <span className="absolute left-0.5 top-[0.08em] h-[0.95em] w-[3px] animate-[blink_1s_steps(1)_infinite] bg-teal" />
    </span>
  );

  // Untyped letters stay invisible, so the page doesn't jump while typing
  const part = (text: string, start: number, color = "") => {
    const n = Math.min(Math.max(count - start, 0), text.length);
    const active = count >= start && (count < start + text.length || start + text.length === full.length);
    return (
      <span className={color}>
        {text.slice(0, n)}
        {active && cursor}
        <span className="invisible">{text.slice(n)}</span>
      </span>
    );
  };

  return (
    <h1 className="text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
      <span className="sr-only">{full}</span>
      <span aria-hidden>
        {part(first, 0)}
        {part(second, first.length, "text-teal")}
      </span>
    </h1>
  );
}
