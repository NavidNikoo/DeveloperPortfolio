"use client";

import { motion } from "framer-motion";
import { aboutParagraphs, focusAreas } from "@/content/portfolio";
import { SectionHeading } from "../SectionHeading";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 lg:py-32"
    >
      <SectionHeading index="02" label="About" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-15%" }}
        variants={container}
        className="max-w-prose"
      >
        {aboutParagraphs.map((para, i) => (
          <motion.p
            key={i}
            variants={item}
            className="mb-5 text-base leading-relaxed text-fg-muted lg:text-lg"
          >
            {para}
          </motion.p>
        ))}

        <motion.div variants={item} className="mt-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle">
            Focus areas
          </p>
          <ul className="flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-border bg-bg-elevated px-3.5 py-1.5 text-xs text-fg-muted transition-all duration-500 hover:-translate-y-px hover:border-accent/40 hover:text-fg"
              >
                {area}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
