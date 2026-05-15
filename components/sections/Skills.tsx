"use client";

import { motion } from "framer-motion";
import { skills } from "@/content/portfolio";
import { SectionHeading } from "../SectionHeading";

/** Matches content label so we can tune hierarchy without extra schema. */
const AI_SYSTEMS_LABEL = "AI Systems";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 lg:py-32"
    >
      <SectionHeading index="05" label="Toolkit" />

      <div className="grid gap-12 sm:grid-cols-2 sm:gap-x-14 sm:gap-y-12">
        {skills.map((group, i) => {
          const isAiSystems = group.label === AI_SYSTEMS_LABEL;

          return (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.05,
              }}
              className={
                isAiSystems
                  ? "rounded-xl border border-accent/20 bg-accent/[0.04] p-5 shadow-[0_0_40px_-28px_rgba(var(--accent-rgb),0.5)] sm:p-6"
                  : ""
              }
            >
              <p
                className={
                  isAiSystems
                    ? "mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
                    : "mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle"
                }
              >
                {group.label}
              </p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ y: -2 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 22,
                    }}
                    className="rounded-md border border-border bg-bg-elevated/70 px-3 py-2 font-mono text-[12px] leading-none text-fg-muted shadow-none transition-[border-color,box-shadow,color,background-color] duration-300 ease-out hover:border-accent/40 hover:bg-bg-elevated hover:text-fg hover:shadow-[0_0_24px_-10px_rgba(var(--accent-rgb),0.55)]"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
