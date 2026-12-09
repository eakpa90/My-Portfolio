"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

/** Scroll-triggered fade/rise reveal. Respects prefers-reduced-motion. */
export default function Reveal({ children, delay = 0, className, y = 12 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`min-w-0 ${className ?? ""}`}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
