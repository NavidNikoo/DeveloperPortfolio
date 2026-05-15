"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import { profile } from "@/content/portfolio";
import { SectionHeading } from "../SectionHeading";

type SubmitState = "idle" | "loading" | "success" | "error";

const placeholderLines = [
  "Tell me what you're building...",
  "Share the role, project, or problem space...",
  "What would make this worth exploring?",
];

const systemItems = [
  ["STATUS", "AVAILABLE FOR WORK"],
  ["LOCATION", "ORANGE COUNTY, CA"],
  ["FOCUS", "AI + HEALTHCARE SYSTEMS"],
];

const currentlyBuilding = [
  "Insurance automation tooling",
  "Clinical workflow software",
  "AI-powered healthcare infrastructure",
];

const contactFieldClass =
  "contact-field w-full rounded-lg border border-border px-4 py-3 text-sm caret-accent outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[#8b939e] focus:border-accent/50 focus:shadow-[0_0_36px_-18px_rgba(var(--accent-rgb),0.95)]";

function useTypingPlaceholder(lines: string[]): string {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = lines[lineIndex] ?? "";
    const atEnd = charIndex === current.length;
    const atStart = charIndex === 0;

    const timeout = window.setTimeout(
      () => {
        if (!deleting && atEnd) {
          setDeleting(true);
          return;
        }
        if (deleting && atStart) {
          setDeleting(false);
          setLineIndex((i) => (i + 1) % lines.length);
          return;
        }
        setCharIndex((i) => i + (deleting ? -1 : 1));
      },
      atEnd && !deleting ? 1200 : deleting ? 24 : 42,
    );

    return () => window.clearTimeout(timeout);
  }, [charIndex, deleting, lineIndex, lines]);

  return (lines[lineIndex] ?? "").slice(0, charIndex);
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="group block">
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle transition-colors group-focus-within:text-accent">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={contactFieldClass}
        style={{
          color: "#f6f6f7",
          WebkitTextFillColor: "#f6f6f7",
        }}
      />
    </label>
  );
}

export function Contact() {
  const [open, setOpen] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusText, setStatusText] = useState(
    "Messages route to nikoonavid@yahoo.com. Typically replies within 24–48 hours.",
  );
  const typedPlaceholder = useTypingPlaceholder(placeholderLines);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("loading");
    setStatusText("Routing message through contact endpoint...");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Could not send message.");
      }

      form.reset();
      setSubmitState("success");
      setStatusText("Message sent. I’ll get back to you soon.");
    } catch (error) {
      setSubmitState("error");
      setStatusText(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 lg:py-32"
    >
      <SectionHeading index="06" label="Get in touch" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-prose"
      >
        <h3 className="text-display font-semibold tracking-tight text-fg">
          Let&apos;s build something.
        </h3>
        <p className="mt-5 text-base leading-relaxed text-fg-muted lg:text-lg">
          I&apos;m always open to thoughtful conversations — whether it&apos;s
          a role, a collaboration, or just an interesting problem. The fastest
          way to reach me is email or LinkedIn.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="contact-panel"
            className="group relative inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent-muted px-5 py-3 text-sm font-medium text-accent transition-all duration-300 hover:-translate-y-px hover:border-accent/60 hover:bg-accent/15 hover:shadow-[0_0_26px_-10px_rgba(var(--accent-rgb),0.8)]"
          >
            {open ? "Close panel" : "Say hello"}
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              {open ? "−" : "→"}
            </span>
          </button>
          {profile.socials
            .filter((s) => s.icon !== "email")
            .map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-fg-muted transition-colors duration-300 hover:border-border-strong hover:text-fg"
              >
                {s.label}
              </a>
            ))}
        </div>
      </motion.div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="contact-panel"
            initial={{ opacity: 0, height: 0, y: 12, filter: "blur(8px)" }}
            animate={{ opacity: 1, height: "auto", y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, height: 0, y: 8, filter: "blur(8px)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-10 grid gap-5 rounded-2xl border border-border bg-bg-elevated/45 p-4 shadow-[0_0_80px_-48px_rgba(var(--accent-rgb),0.9)] backdrop-blur-xl sm:p-5 lg:grid-cols-[0.8fr_1.2fr] lg:p-6">
              <motion.aside
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="rounded-xl border border-white/10 bg-bg/55 p-5"
              >
                <div className="mb-6 flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_16px_rgba(var(--accent-rgb),0.8)]" />
                  </span>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    Contact system online
                  </p>
                </div>

                <dl className="space-y-4">
                  {systemItems.map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-fg">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
                    Currently building
                  </p>
                  <ul className="mt-3 space-y-2">
                    {currentlyBuilding.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-fg-muted"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.aside>

              <motion.form
                onSubmit={onSubmit}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="rounded-xl border border-white/10 bg-bg/60 p-5"
              >
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" placeholder="Your name" />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="mt-4">
                  <Field
                    label="Subject"
                    name="subject"
                    placeholder="Role, project, collaboration..."
                  />
                </div>

                <label className="group mt-4 block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle transition-colors group-focus-within:text-accent">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder={`${typedPlaceholder}|`}
                    className={`${contactFieldClass} min-h-[160px] resize-y leading-relaxed`}
                    style={{
                      color: "#f6f6f7",
                      WebkitTextFillColor: "#f6f6f7",
                    }}
                  />
                </label>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className={`text-sm ${
                      submitState === "success"
                        ? "text-accent"
                        : submitState === "error"
                          ? "text-red-300"
                          : "text-fg-subtle"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {statusText}
                  </p>

                  <button
                    type="submit"
                    disabled={submitState === "loading"}
                    className="group inline-flex items-center justify-center gap-2 rounded-md border border-accent/30 bg-accent-muted px-5 py-3 text-sm font-medium text-accent transition-all duration-300 hover:-translate-y-px hover:border-accent/60 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitState === "loading" && (
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border border-accent/30 border-t-accent" />
                    )}
                    {submitState === "success" ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="grid h-4 w-4 place-items-center rounded-full border border-accent text-[10px]">
                          ✓
                        </span>
                        Sent
                      </span>
                    ) : (
                      "Send message"
                    )}
                  </button>
                </div>
              </motion.form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
