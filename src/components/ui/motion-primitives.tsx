"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/**
 * MaskTextReveal — clip-path & vertical slide-up text masking animation.
 * Observes a stationary outer span so IntersectionObserver never stalls on translated text.
 */
export function MaskTextReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
  as: Tag = "h2",
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = Boolean(useReducedMotion());
  const active = immediate || inView || reduced;

  return (
    <div ref={ref}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span
            key={`${line}-${i}`}
            className={cn("block overflow-hidden pb-[0.08em] -mb-[0.08em]", lineClassName)}
          >
            <motion.span
              className="block will-change-transform"
              initial={
                reduced
                  ? false
                  : {
                      y: "112%",
                      opacity: 0.001,
                      clipPath: "inset(0 0 100% 0)",
                    }
              }
              animate={
                active
                  ? {
                      y: "0%",
                      opacity: 1,
                      clipPath: "inset(0 0 0% 0)",
                    }
                  : undefined
              }
              transition={{
                duration: 0.82,
                delay: delay + i * stagger,
                ease: EASE_CINEMATIC,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/**
 * ScrollRevealBlock — GPU-only transform & opacity entrance on scroll.
 */
export function ScrollRevealBlock({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.16 });
  const reduced = Boolean(useReducedMotion());

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.72, delay, ease: EASE_CINEMATIC }}
    >
      {children}
    </motion.div>
  );
}

/**
 * ParallaxImage — Smooth GPU-accelerated scroll parallax image inside a double-bezel frame.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  aspectClass = "aspect-[16/10]",
  offset = 38,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  darkFrame = false,
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  offset?: number;
  priority?: boolean;
  sizes?: string;
  darkFrame?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.07, 1.14]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "p-1.5 sm:p-2 rounded-[2rem] transition-colors",
        darkFrame
          ? "bg-white/[0.06] ring-1 ring-white/12 shadow-[0_28px_70px_-32px_rgba(0,0,0,0.75)]"
          : "bg-[#061826]/[0.04] ring-1 ring-[#061826]/10 shadow-[0_24px_60px_-34px_rgba(6,24,38,0.3)]",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[calc(2rem-0.5rem)] bg-[#061826]",
          aspectClass
        )}
      >
        <motion.div
          style={reduced ? undefined : { y, scale }}
          className="relative w-full h-full will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            unoptimized={src.startsWith("data:") || src.startsWith("http")}
            sizes={sizes}
            className="object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}

/**
 * DepthSpotlightCard — 21st.dev-inspired interactive 3D depth tilt + radial spotlight card.
 * Driven strictly by MotionValues outside React state to maintain 60fps on desktop and stay clean on mobile.
 */
export function DepthSpotlightCard({
  children,
  className,
  innerClassName,
  dark = false,
  tilt = 6,
  spotlightColor,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  dark?: boolean;
  tilt?: number;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [tilt, -tilt]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-tilt, tilt]), {
    stiffness: 220,
    damping: 24,
  });

  const glow =
    spotlightColor ||
    (dark ? "rgba(16, 185, 129, 0.22)" : "rgba(4, 120, 87, 0.12)");
  const background = useMotionTemplate`radial-gradient(320px circle at ${spotX}px ${spotY}px, ${glow}, transparent 72%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
    spotX.set(x);
    spotY.set(y);
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
    spotX.set(-300);
    spotY.set(-300);
  }

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
      }
      className={cn(
        "group relative p-1.5 rounded-[1.75rem] transition-shadow duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        dark
          ? "bg-white/[0.05] ring-1 ring-white/12 hover:ring-emerald-400/35"
          : "bg-[#061826]/[0.035] ring-1 ring-[#061826]/10 hover:ring-emerald-700/30 shadow-[0_18px_45px_-32px_rgba(6,24,38,0.22)]",
        className
      )}
    >
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-[calc(1.75rem-0.375rem)]",
          dark
            ? "bg-[#092133]/95 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            : "bg-white text-[#071928] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]",
          innerClassName
        )}
      >
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{ background }}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}

/**
 * MagneticButton — Full-pill button with nested Button-in-Button trailing icon & magnetic pull.
 */
export function MagneticButton({
  href,
  children,
  icon,
  variant = "primary",
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "dark" | "glass";
  className?: string;
  external?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20 });
  const springY = useSpring(y, { stiffness: 280, damping: 20 });

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const baseStyles = cn(
    "group inline-flex items-center gap-3 whitespace-nowrap rounded-full pl-5 pr-2 py-2 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2",
    variant === "primary" &&
      "bg-emerald-500 text-[#04141f] hover:bg-emerald-400 shadow-[0_12px_30px_-10px_rgba(16,185,129,0.55)]",
    variant === "dark" &&
      "bg-[#061826] text-white hover:bg-[#0c2a42] shadow-[0_14px_32px_-16px_rgba(6,24,38,0.65)]",
    variant === "glass" &&
      "bg-white/12 text-white border border-white/25 hover:bg-white/20 backdrop-blur-md",
    className
  );

  const iconWrap = cn(
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105",
    variant === "primary" && "bg-[#04141f]/12 text-[#04141f]",
    variant === "dark" && "bg-white/14 text-emerald-300",
    variant === "glass" && "bg-white/16 text-white"
  );

  const content = (
    <>
      <span>{children}</span>
      {icon && <span className={iconWrap}>{icon}</span>}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduced ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={baseStyles}>
          {content}
        </a>
      ) : (
        <Link href={href} className={baseStyles}>
          {content}
        </Link>
      )}
    </motion.div>
  );
}

const EMPTY_SUBSCRIBE = () => () => {};
function getNativeScrollTimelineSupport() {
  return typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");
}

/**
 * ScrollProgressBar — Uses native CSS scroll-driven animation when supported,
 * with Motion useScroll + useSpring fallback (Modern Web Guidance compliant).
 */
export function ScrollProgressBar() {
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const nativeCss = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    getNativeScrollTimelineSupport,
    () => false
  );

  if (reduced) return null;

  if (nativeCss) {
    return (
      <div
        aria-hidden="true"
        className="css-scroll-progress fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-400 pointer-events-none"
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-400 pointer-events-none"
    />
  );
}

/**
 * AnimatedCounter — Smooth count-up when visible in viewport.
 */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = Boolean(useReducedMotion());
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, reduced]);

  const shown = reduced ? value : display;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {new Intl.NumberFormat("id-ID").format(shown)}
      {suffix}
    </span>
  );
}

/**
 * PageIntro — Cohesive editorial subpage header with MaskTextReveal.
 */
export function PageIntro({
  eyebrow,
  titleLines,
  description,
  children,
}: {
  eyebrow?: string;
  titleLines: string[];
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#061826] text-white pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-civic-grid-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-emerald-500/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-30%] left-[-5%] h-[320px] w-[320px] rounded-full bg-amber-400/12 blur-[110px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <p className="mb-4 inline-flex items-center rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
            {eyebrow}
          </p>
        )}
        <MaskTextReveal
          as="h1"
          immediate
          lines={titleLines}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white max-w-4xl"
        />
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
