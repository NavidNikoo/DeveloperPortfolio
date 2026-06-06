"use client";

import { motion } from "framer-motion";
import { experience } from "@/content/portfolio";
import { SectionHeading } from "../SectionHeading";

const ExternalIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 lg:py-32"
    >
      <SectionHeading index="04" label="Experience" />

      <ol className="flex flex-col gap-10">
        {experience.map((role, i) => {
          const Wrapper = role.href ? "a" : "div";
          const wrapperProps = role.href
            ? { href: role.href, target: "_blank" as const, rel: "noreferrer" }
            : {};

          return (
            <motion.li
              key={`${role.company}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            >
              <Wrapper
                {...wrapperProps}
                className="group -m-4 grid gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-border hover:bg-bg-elevated/30 hover:shadow-[0_0_40px_-28px_rgba(var(--accent-rgb),0.65)] lg:grid-cols-[160px_1fr]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle lg:pt-1.5">
                  {role.period}
                </p>
                <div>
                  <h3 className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-lg font-semibold tracking-tight text-fg">
                    {role.title}
                    <span className="text-accent"> · {role.company}</span>
                    {role.href && (
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-accent/20 bg-accent-muted text-accent opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                        <ExternalIcon />
                      </span>
                    )}
                  </h3>
                  {role.badges && role.badges.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {role.badges.map((badge) => (
                        <li
                          key={badge}
                          className="rounded-md border border-accent/15 bg-accent-muted/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent"
                        >
                          {badge}
                        </li>
                      ))}
                    </ul>
                  )}
                  {role.location && (
                    <p className="mt-0.5 text-xs text-fg-subtle">
                      {role.location}
                    </p>
                  )}
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {role.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted"
                      >
                        <span
                          aria-hidden
                          className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-fg-subtle transition-colors duration-300 group-hover:bg-accent"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Wrapper>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
