"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  lines: string[];
  /** Prompt glyph rendered before the line, e.g. ">" or "$". */
  prompt?: string;
  /** Avg ms per character while typing. Slight jitter is added. */
  typeSpeed?: number;
  /** Ms per character while deleting. */
  deleteSpeed?: number;
  /** Ms to hold a fully-typed line before deletion starts. */
  holdMs?: number;
}

type Phase = "typing" | "holding" | "deleting";

/**
 * Minimal terminal-style typewriter. Cycles through lines with a soft
 * jitter on typing speed and a blinking block cursor. Built to be one
 * small atmospheric line — not a UI metaphor.
 */
export function Typewriter({
  lines,
  prompt = ">",
  typeSpeed = 55,
  deleteSpeed = 28,
  holdMs = 1700,
}: TypewriterProps) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const current = lines[lineIdx] ?? "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (phase === "typing") {
      if (charIdx < current.length) {
        timer = setTimeout(
          () => setCharIdx((c) => c + 1),
          typeSpeed + Math.random() * typeSpeed * 0.6,
        );
      } else {
        timer = setTimeout(() => setPhase("holding"), holdMs);
      }
    } else if (phase === "holding") {
      timer = setTimeout(() => setPhase("deleting"), 700);
    } else {
      if (charIdx > 0) {
        timer = setTimeout(() => setCharIdx((c) => c - 1), deleteSpeed);
      } else {
        setLineIdx((i) => (i + 1) % lines.length);
        setPhase("typing");
      }
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [charIdx, lineIdx, phase, lines, typeSpeed, deleteSpeed, holdMs]);

  const text = (lines[lineIdx] ?? "").slice(0, charIdx);

  return (
    <span
      className="inline-flex items-center font-mono text-sm text-fg-muted"
      aria-live="polite"
    >
      <span className="mr-2 text-accent">{prompt}</span>
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="ml-[2px] inline-block h-[1em] w-[7px] translate-y-[1px] animate-blink bg-accent/80"
      />
    </span>
  );
}
