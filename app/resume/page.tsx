import type { Metadata } from "next";
import Link from "next/link";
import {
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${profile.name} — ${profile.title}. Portfolio résumé.`,
  robots: { index: false, follow: true },
};

export default function ResumePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="resume-sheet relative z-10 mx-auto max-w-[680px] px-6 pb-24 pt-16 sm:px-8 lg:pt-24">
      <nav className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-8">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle transition-colors hover:text-fg"
        >
          ← Portfolio
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.resumePdfHref}
            download={profile.resumeDownloadFilename}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium text-fg-muted transition-all hover:border-border-strong hover:text-fg"
          >
            Download PDF
          </a>
          <Link
            href="/"
            className="rounded-md border border-accent/30 bg-accent-muted px-4 py-2 text-sm font-medium text-accent transition-all hover:border-accent/60"
          >
            Home
          </Link>
        </div>
      </nav>

      <header className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg font-medium text-fg-muted">{profile.title}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-fg-subtle">
          {profile.location !== "TODO: City, Country" && (
            <li>{profile.location}</li>
          )}
          <li>
            <a className="hover:text-fg" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          {profile.socials
            .filter((s) => s.icon !== "email")
            .map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-fg"
                >
                  {s.label}
                </a>
              </li>
            ))}
        </ul>
      </header>

      <section className="mb-10">
        <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
          Summary
        </h2>
        <p className="text-pretty text-base leading-relaxed text-fg-muted">
          {profile.shortBio}
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
          Experience
        </h2>
        <ol className="flex flex-col gap-8">
          {experience.map((role, i) => (
            <li key={`${role.company}-${i}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <p className="font-semibold text-fg">{role.title}</p>
                  <p className="text-sm text-accent">{role.company}</p>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">
                  {role.period}
                  {role.location ? ` · ${role.location}` : ""}
                </p>
              </div>
              <ul className="mt-3 flex flex-col gap-1.5">
                {role.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-2 text-sm leading-relaxed text-fg-muted"
                  >
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
          Selected projects
        </h2>
        <ul className="flex flex-col gap-5">
          {featured.map((p) => (
            <li key={p.slug}>
              <p className="font-semibold text-fg">{p.title}</p>
              <p className="text-sm text-fg-muted">{p.tagline}</p>
              <ul className="mt-2 flex flex-col gap-1">
                {p.highlights.slice(0, 2).map((h) => (
                  <li key={h} className="text-sm text-fg-muted">
                    — {h}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {education.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
            Education
          </h2>
          <ul className="flex flex-col gap-6">
            {education.map((e, i) => (
              <li key={`${e.school}-${i}`}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-semibold text-fg">{e.school}</p>
                    <p className="text-sm text-fg-muted">{e.credential}</p>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">
                    {e.period}
                  </p>
                </div>
                {e.highlights && e.highlights.length > 0 && (
                  <ul className="mt-2 flex flex-col gap-1">
                    {e.highlights.map((h) => (
                      <li key={h} className="text-sm text-fg-muted">
                        — {h}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
          Skills
        </h2>
        <div className="flex flex-col gap-4">
          {skills.map((g) => (
            <div key={g.label}>
              <p className="mb-1 text-xs font-medium text-fg">{g.label}</p>
              <p className="text-sm leading-relaxed text-fg-muted">
                {g.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-16 border-t border-border pt-8 text-xs text-fg-subtle">
        <p className="font-mono tracking-wide">
          Last updated {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
