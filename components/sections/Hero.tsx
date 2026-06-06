"use client";

import { motion } from "framer-motion";
import { profile } from "@/content/portfolio";
import { HeroCube } from "../HeroCube";
import { Typewriter } from "../Typewriter";

const TERMINAL_LINES = [
  "initializing systems",
  "building high-leverage software",
  "designing intelligent workflows",
];

/**
 * Each line reveals with a soft blur-to-sharp transition. Stagger is short
 * (≈80ms) so the whole hero settles in just over a second.
 */
const reveal = {
  hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.95,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.05 + i * 0.08,
    },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[88vh] flex-col justify-center pb-24 pt-12 lg:min-h-screen lg:pt-0"
    >
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
      />
      <HeroCube />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={reveal}
        className="relative z-10"
      >
        <Typewriter lines={TERMINAL_LINES} prompt=">" />
      </motion.div>

      <motion.h2
        id="hero-heading"
        custom={1}
        initial="hidden"
        animate="visible"
        variants={reveal}
        className="relative z-10 mt-6 text-balance text-display-lg font-semibold text-fg lg:hidden"
      >
        {profile.name}.
      </motion.h2>

      <motion.h3
        custom={2}
        initial="hidden"
        animate="visible"
        variants={reveal}
        className="relative z-10 mt-2 text-balance text-display font-semibold text-fg-muted lg:mt-8 lg:text-display-lg lg:text-fg"
      >
        I build systems that compound.
      </motion.h3>

      <motion.p
        custom={3}
        initial="hidden"
        animate="visible"
        variants={reveal}
        className="relative z-10 mt-6 max-w-prose text-pretty text-base leading-relaxed text-fg-muted lg:text-lg"
      >
        Software engineer focused on{" "}
        <span className="text-fg">workflow automation</span>,{" "}
        <span className="text-fg">AI</span>, and{" "}
        <span className="text-fg">healthcare systems</span>. I build production
        tools that solve operational problems — from browser automation platforms
        used in clinical workflows to real-time simulation engines.
      </motion.p>

      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={reveal}
        className="relative z-10 mt-10 flex flex-wrap items-center gap-4"
      >
        <a
          href="#projects"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md border border-accent/30 bg-accent-muted px-5 py-3 text-sm font-medium text-accent transition-all duration-500 hover:-translate-y-px hover:border-accent/60 hover:bg-accent/15 hover:shadow-[0_0_22px_-6px_var(--accent)]"
        >
          <span className="relative z-10">See my work</span>
          <span
            aria-hidden
            className="relative z-10 transition-transform duration-500 group-hover:translate-x-0.5"
          >
            →
          </span>
        </a>
        <a
          href={profile.resumeHref}
          download={profile.resumeDownloadFilename}
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-fg-muted transition-all duration-500 hover:-translate-y-px hover:border-border-strong hover:text-fg"
        >
          Résumé
        </a>
      </motion.div>
    </section>
  );
}
