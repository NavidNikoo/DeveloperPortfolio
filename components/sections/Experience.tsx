"use client";

import { motion } from "framer-motion";
import { experience } from "@/content/portfolio";
import { SectionHeading } from "../SectionHeading";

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
                className="group grid gap-4 lg:grid-cols-[160px_1fr]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle lg:pt-1.5">
                  {role.period}
                </p>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-fg">
                    {role.title}
                    <span className="text-accent"> · {role.company}</span>
                  </h3>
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
