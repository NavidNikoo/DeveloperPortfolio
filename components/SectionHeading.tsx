"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  label: string;
  children?: ReactNode;
}

export function SectionHeading({ index, label, children }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mb-10 flex items-baseline gap-4"
    >
      <span className="font-mono text-xs text-fg-subtle">{index}</span>
      <h2 className="text-heading font-semibold tracking-tight text-fg">
        {label}
      </h2>
      {children}
      <span aria-hidden className="h-px flex-1 bg-border" />
    </motion.div>
  );
}
