"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_CINEMATIC } from "@/components/ui/motion-primitives";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = Boolean(useReducedMotion());

  return (
    <>
      {!reduced && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1, opacity: 0.95 }}
          animate={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
          className="fixed top-0 left-0 right-0 z-50 h-1 origin-right bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-500 pointer-events-none"
        />
      )}
      {/* Opacity-only reveal keeps position: sticky working and never blocks SSR LCP */}
      <motion.div
        initial={reduced ? false : { opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, ease: EASE_CINEMATIC }}
      >
        {children}
      </motion.div>
    </>
  );
}
