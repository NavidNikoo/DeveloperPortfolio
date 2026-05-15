"use client";

import { motion } from "framer-motion";
import { nav, profile } from "@/content/portfolio";
import { useActiveSection } from "./hooks/useActiveSection";
import { SocialIcon } from "./SocialIcon";
import { ThemeSwitcher } from "./theme/ThemeSwitcher";

const sectionIds = nav.map((item) => item.id);

export function Sidebar() {
  const active = useActiveSection(sectionIds);

  return (
    <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:py-24 lg:pr-12 xl:pr-16">
      <div className="flex flex-col gap-10">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl font-semibold tracking-tight text-fg xl:text-5xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="mt-3 text-lg font-medium text-fg/90"
          >
            {profile.title}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
            className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted"
          >
            {profile.shortBio}
          </motion.p>
        </div>

        <motion.nav
          aria-label="Primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.24 }}
        >
          <ul className="flex flex-col gap-2">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center gap-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] outline-none"
                  >
                    <span
                      className={`relative inline-block h-px transition-all duration-500 ease-out-expo ${
                        isActive
                          ? "w-16 bg-fg"
                          : "w-8 bg-fg-subtle group-hover:w-16 group-hover:bg-fg"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`transition-colors duration-300 ${
                        isActive
                          ? "text-fg"
                          : "text-fg-subtle group-hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.28 }}
        >
          <a
            href={profile.resumeHref}
            download={profile.resumeDownloadFilename}
            className="inline-flex items-center gap-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle transition-colors hover:text-fg"
          >
            <span className="inline-block h-px w-8 bg-fg-subtle" aria-hidden />
            Résumé
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex flex-col gap-6"
      >
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
            Theme
          </p>
          <ThemeSwitcher />
        </div>

        <div className="flex items-center gap-5">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.icon === "email" ? undefined : "_blank"}
              rel={social.icon === "email" ? undefined : "noreferrer"}
              aria-label={social.label}
              className="text-fg-subtle transition-colors duration-200 hover:text-fg"
            >
              <SocialIcon name={social.icon} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </motion.div>
    </aside>
  );
}
