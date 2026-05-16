"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/content/portfolio";
import { githubRepositoriesUrl, projects } from "@/content/portfolio";
import { SectionHeading } from "../SectionHeading";

const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="8 7 17 7 17 16" />
  </svg>
);

const GithubIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
    />
  </svg>
);

const linkLabel = (project: Project): string =>
  project.links.live?.includes("drive.google.com") ? "Demo" : "Live";

const isResolved = (href?: string): boolean =>
  Boolean(href) && href !== "TODO" && !href!.startsWith("TODO");

function ProjectMedia({ project }: { project: Project }) {
  const hasImage = Boolean(project.media.image);
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-bg-elevated">
      {hasImage ? (
        <Image
          src={project.media.image!}
          alt={project.media.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-bg-elevated to-bg-subtle p-6 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle">
            {project.year}
          </span>
          <span className="text-sm text-fg-muted">
            Preview coming soon
          </span>
        </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30"
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null);

  // Write cursor position directly to CSS vars (no React re-render). The
  // spotlight pseudo-layer below reads --mx / --my for a radial accent
  // gradient that follows the pointer across the card.
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 }}
      whileHover={{ y: -3 }}
      className="group relative grid gap-6 overflow-hidden rounded-xl border border-border bg-bg-elevated/40 p-6 backdrop-blur-[2px] transition-[border-color,background-color,box-shadow] duration-500 hover:border-accent/30 hover:bg-bg-elevated/80 hover:shadow-[0_0_60px_-30px_rgba(var(--accent-rgb),0.55)] lg:grid-cols-5 lg:gap-8 lg:p-7"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(480px circle at var(--mx, 50%) var(--my, 0%), rgba(var(--accent-rgb), 0.08), transparent 40%)",
        }}
      />
      <div className="lg:col-span-2">
        <ProjectMedia project={project} />
      </div>

      <div className="flex flex-col lg:col-span-3">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Featured · {project.year}
          </p>
          <div className="flex items-center gap-3 text-fg-subtle">
            {isResolved(project.links.repo) && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} source on GitHub`}
                className="transition-colors duration-200 hover:text-fg"
              >
                <GithubIcon />
              </a>
            )}
            {isResolved(project.links.live) && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="transition-colors duration-200 hover:text-fg"
              >
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg lg:text-3xl">
          {isResolved(project.links.live) ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 hover:bg-[length:100%_1px]"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-1 text-sm text-fg-muted">{project.tagline}</p>

        <p className="mt-4 text-pretty text-sm leading-relaxed text-fg-muted lg:text-base">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-col gap-1.5">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2.5 text-sm text-fg-muted"
            >
              <span
                aria-hidden
                className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-accent"
              />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-md border border-border bg-bg-subtle px-2.5 py-1 font-mono text-[11px] text-fg-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {isResolved(project.links.repo) && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className="group/action inline-flex items-center gap-2 rounded-md border border-border bg-bg-subtle/80 px-3 py-2 text-xs font-medium text-fg-muted transition-all duration-300 hover:-translate-y-px hover:border-accent/35 hover:text-fg hover:shadow-[0_0_24px_-14px_rgba(var(--accent-rgb),0.8)]"
            >
              <GithubIcon />
              Source
            </a>
          )}
          {isResolved(project.links.live) && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="group/action inline-flex items-center gap-2 rounded-md border border-accent/25 bg-accent-muted px-3 py-2 text-xs font-medium text-accent transition-all duration-300 hover:-translate-y-px hover:border-accent/55 hover:bg-accent/15 hover:shadow-[0_0_24px_-12px_rgba(var(--accent-rgb),0.85)]"
            >
              {linkLabel(project)}
              <span className="transition-transform duration-300 group-hover/action:translate-x-0.5">
                <ArrowIcon />
              </span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 lg:py-32"
    >
      <SectionHeading index="03" label="Selected Work" />

      <div className="flex flex-col gap-6 lg:gap-8">
        {projects
          .filter((p) => p.featured)
          .map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12 flex justify-center border-t border-border pt-12 lg:mt-16 lg:pt-14"
      >
        <a
          href={githubRepositoriesUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 rounded-lg border border-border bg-bg-elevated/50 px-5 py-3 text-sm font-medium text-fg-muted backdrop-blur-sm transition-all duration-300 hover:-translate-y-px hover:border-accent/35 hover:bg-bg-elevated hover:text-fg hover:shadow-[0_0_40px_-18px_rgba(var(--accent-rgb),0.55)]"
        >
          <GithubIcon />
          <span>View more on GitHub</span>
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <ArrowIcon />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
