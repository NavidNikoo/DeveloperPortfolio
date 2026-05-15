"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, profile } from "@/content/portfolio";
import { SocialIcon } from "./SocialIcon";

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while drawer is open; restore on close.
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  // Close on escape for keyboard users
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-bg/80 px-5 backdrop-blur-md lg:hidden">
        <a
          href="#hero"
          className="text-sm font-semibold tracking-tight text-fg"
        >
          {profile.name}
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-9 w-9 items-center justify-center rounded-md text-fg-muted transition-colors hover:text-fg"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 right-0 top-0 block h-px bg-current transition-transform duration-300 ease-out-expo ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 right-0 block h-px bg-current transition-transform duration-300 ease-out-expo ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-bg/95 backdrop-blur-md lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full flex-col px-8 pb-12 pt-24"
              aria-label="Primary"
            >
              <ul className="flex flex-col gap-2">
                {nav.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.08 + idx * 0.04,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-3 text-3xl font-semibold tracking-tight text-fg"
                    >
                      <span className="font-mono text-xs text-fg-subtle">
                        {item.index}
                      </span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-8 border-t border-border pt-10">
                <a
                  href={profile.resumeHref}
                  download={profile.resumeDownloadFilename}
                  onClick={() => setOpen(false)}
                  className="font-mono text-xs uppercase tracking-[0.22em] text-fg-subtle transition-colors hover:text-fg"
                >
                  Résumé →
                </a>

                <div className="flex items-center gap-5">
                  {profile.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.icon === "email" ? undefined : "_blank"}
                      rel={social.icon === "email" ? undefined : "noreferrer"}
                      aria-label={social.label}
                      className="text-fg-subtle transition-colors hover:text-fg"
                    >
                      <SocialIcon name={social.icon} className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
