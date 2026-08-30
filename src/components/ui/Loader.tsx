"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useAnimation, Variants } from "framer-motion";

/* ─────────────────────────── types ─────────────────────────── */
interface Greeting {
  word: string;
  lang: string;
  gradient: [string, string, string];
}

interface OrbConfig {
  left: string;
  top: string;
  size: number;
  dur: number;
  delay: number;
  color: string;
}

interface LoaderProps {
  onComplete?: () => void;
}

/* ─────────────────────────── data ─────────────────────────── */
const GREETINGS: Greeting[] = [
  { word: "Hello",   lang: "EN", gradient: ["#e0f2fe", "#38bdf8", "#818cf8"] },
  { word: "Namaste", lang: "HI", gradient: ["#dcfce7", "#4ade80", "#22d3ee"] },
  { word: "Hola",    lang: "ES", gradient: ["#fef3c7", "#fbbf24", "#f97316"] },
  { word: "Bonjour", lang: "FR", gradient: ["#fce7f3", "#f0abfc", "#818cf8"] },
  { word: "Ciao",    lang: "IT", gradient: ["#e0f2fe", "#67e8f9", "#38bdf8"] },
];

const TAG_STR = "</Hello>";

const DWELL_DELAYS: number[] = [1700, 1650, 1300, 1400, 1400];

const ORBS: OrbConfig[] = [
  { left: "12%",  top: "22%",  size: 520, dur: 20, delay: 0,    color: "#0ea5e9" },
  { left: "82%",  top: "72%",  size: 580, dur: 26, delay: -7,   color: "#6366f1" },
  { left: "70%",  top: "10%",  size: 380, dur: 17, delay: -4,   color: "#0891b2" },
  { left: "5%",   top: "75%",  size: 340, dur: 23, delay: -11,  color: "#818cf8" },
  { left: "50%",  top: "55%",  size: 280, dur: 19, delay: -6,   color: "#7c3aed" },
];

/* ─────────────────────────── variants ─────────────────────────── */
const letterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 64,
    rotateX: -32,
    filter: "blur(12px)",
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.065,
      duration: 0.72,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: (i: number) => ({
    opacity: 0,
    y: -52,
    rotateX: 20,
    filter: "blur(10px)",
    transition: {
      delay: i * 0.034,
      duration: 0.42,
      ease: [0.55, 0, 0.8, 0.45],
    },
  }),
};

const tagCharVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(10px)",
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.08 + i * 0.058,
      duration: 0.68,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: (i: number) => ({
    opacity: 0,
    y: -28,
    filter: "blur(6px)",
    transition: {
      delay: i * 0.03,
      duration: 0.38,
      ease: [0.55, 0, 0.8, 0.45],
    },
  }),
};

const wrapperVariants: Variants = {
  visible: { opacity: 1, scale: 1,    filter: "blur(0px)",  transition: { duration: 0.4 } },
  exit:    { opacity: 0, scale: 0.965, filter: "blur(16px)", transition: { duration: 1.1, ease: [0.4, 0, 0.2, 1] } },
};

const labelVariants: Variants = {
  hidden:  { opacity: 0, y: 10 },
  visible: { opacity: 0.42, y: 0,  transition: { delay: 0.55, duration: 0.75, ease: "easeOut" } },
  exit:    { opacity: 0,    y: -8, transition: { duration: 0.4, ease: "easeIn" } },
};

const langTagVariants: Variants = {
  hidden:  { opacity: 0, y: 6,  scale: 0.92 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { delay: 0.3, duration: 0.55, ease: [0.16,1,0.3,1] } },
  exit:    { opacity: 0, y: -4, scale: 0.94, transition: { duration: 0.35 } },
};

/* ─────────────────────────── sub-components ─────────────────────────── */

/** Animated gradient letter */
function GradientLetter({
  char,
  index,
  gradient,
}: {
  char: string;
  index: number;
  gradient: [string, string, string];
}) {
  const bg = `linear-gradient(148deg, ${gradient[0]} 5%, ${gradient[1]} 45%, ${gradient[2]} 88%)`;
  return (
    <motion.span
      custom={index}
      variants={letterVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="inline-block select-none font-black leading-none"
      style={{
        fontSize: "clamp(4rem, 12vw, 7.5rem)",
        letterSpacing: "-0.04em",
        background: bg,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        willChange: "transform, opacity, filter",
      }}
    >
      {char}
    </motion.span>
  );
}

/** Animated closing-tag character */
function TagChar({ char, index }: { char: string; index: number }) {
  const isSym = char === "<" || char === "/" || char === ">";
  const bg = isSym
    ? "linear-gradient(148deg, #67e8f9, #22d3ee)"
    : "linear-gradient(148deg, #c7d2fe, #a5b4fc, #818cf8)";
  return (
    <motion.span
      custom={index}
      variants={tagCharVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="inline-block select-none font-mono font-bold leading-none"
      style={{
        fontSize: "clamp(2.8rem, 8vw, 5.2rem)",
        letterSpacing: "-0.025em",
        background: bg,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        willChange: "transform, opacity, filter",
      }}
    >
      {char}
    </motion.span>
  );
}

/** Blinking cursor */
function Cursor() {
  return (
    <motion.span
      className="inline-block ml-1 rounded-sm self-end select-none"
      style={{
        width: 3,
        height: "clamp(2.4rem, 7vw, 4.4rem)",
        marginBottom: 5,
        background: "#38bdf8",
        flexShrink: 0,
      }}
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 0.92, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/** Ambient orb */
function Orb({ orb }: { orb: OrbConfig }) {
  return (
    <motion.div
      className="pointer-events-none absolute rounded-full"
      style={{
        left:   orb.left,
        top:    orb.top,
        width:  orb.size,
        height: orb.size,
        marginLeft: -orb.size / 2,
        marginTop:  -orb.size / 2,
        background: `radial-gradient(circle, ${orb.color}22 0%, ${orb.color}0d 45%, transparent 70%)`,
      }}
      animate={{
        scale: [1, 1.14, 0.92, 1.09, 1],
        x:     [0, 22, -16, 10, 0],
        y:     [0, -18, 22, -7, 0],
      }}
      transition={{
        duration:   orb.dur,
        delay:      orb.delay,
        repeat:     Infinity,
        ease:       "easeInOut",
        repeatType: "mirror",
      }}
    />
  );
}

/** Progress dot strip */
function DotStrip({
  count,
  active,
  allDone,
}: {
  count: number;
  active: number;
  allDone: boolean;
}) {
  return (
    <div className="flex items-center gap-[10px]">
      {Array.from({ length: count }).map((_, i) => {
        const isDone   = allDone || i < active;
        const isActive = !allDone && i === active;
        return (
          <motion.div
            key={i}
            className="rounded-full"
            animate={{
              width:      isActive ? 28 : 8,
              height:     8,
              opacity:    isDone || isActive ? 1 : 0.22,
              background:
                isDone || isActive
                  ? "linear-gradient(90deg, #38bdf8, #818cf8)"
                  : "rgba(56,189,248,0.18)",
            }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}
    </div>
  );
}

/** Shimmer progress bar */
function ShimmerBar() {
  return (
    <div
      className="relative overflow-hidden rounded-full"
      style={{ height: 2, width: 110 }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: "rgba(56,189,248,0.10)" }}
      />
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          width: "42%",
          background:
            "linear-gradient(90deg, transparent, #38bdf8, #818cf8, transparent)",
        }}
        animate={{ x: ["-140%", "360%"] }}
        transition={{
          duration:    2.2,
          repeat:      Infinity,
          ease:        "easeInOut",
          repeatDelay: 0.5,
        }}
      />
    </div>
  );
}

/* ─────────────────────────── main component ─────────────────────────── */
export default function Loader({ onComplete }: LoaderProps) {
  const [idx,     setIdx]     = useState<number>(0);
  const [showTag, setShowTag] = useState<boolean>(false);
  const [exiting, setExiting] = useState<boolean>(false);
  const [gone,    setGone]    = useState<boolean>(false);

  const dwellTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* clear helper */
  const clearDwell = useCallback(() => {
    if (dwellTimer.current) clearTimeout(dwellTimer.current);
  }, []);

  /* advance greeting or switch to closing tag */
  useEffect(() => {
    if (showTag || gone) return;
    clearDwell();
    dwellTimer.current = setTimeout(() => {
      if (idx === GREETINGS.length - 1) {
        setShowTag(true);
      } else {
        setIdx((p) => p + 1);
      }
    }, DWELL_DELAYS[idx] ?? 750);
    return clearDwell;
  }, [idx, showTag, gone, clearDwell]);

  /* exit after closing tag display */
  useEffect(() => {
    if (!showTag) return;
    const t1 = setTimeout(() => {
      setExiting(true);
      const t2 = setTimeout(() => {
        setGone(true);
        onComplete?.();
      }, 1100);
      return () => clearTimeout(t2);
    }, 1800);
    return () => clearTimeout(t1);
  }, [showTag, onComplete]);

  if (gone) return null;

  const current = GREETINGS[idx];

  return (
    <motion.div
      variants={wrapperVariants}
      initial="visible"
      animate={exiting ? "exit" : "visible"}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 30% 40%, #0f172a 0%, #020817 60%, #050d1e 100%)",
      }}
    >
      {/* ── Ambient orbs ── */}
      {ORBS.map((o, i) => (
        <Orb key={i} orb={o} />
      ))}

      {/* ── Vignette ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 20%, rgba(2,8,23,0.88) 100%)",
        }}
      />

      {/* ── Fine grain overlay ── */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.025]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* ── Language tag ── */}
      <AnimatePresence mode="wait">
        {!showTag && (
          <motion.span
            key={current.lang}
            variants={langTagVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute bottom-5 right-5 font-mono text-[10px] tracking-[0.28em] uppercase select-none"
            style={{ color: "rgba(129,140,248,0.45)" }}
          >
            {current.lang}
          </motion.span>
        )}
      </AnimatePresence>

      {/* ── Central content ── */}
      <div
        className="relative flex flex-col items-center gap-7"
        style={{ perspective: 900 }}
      >
        {/* Dots */}
        <DotStrip
          count={GREETINGS.length}
          active={idx}
          allDone={showTag}
        />

        {/* Word area */}
        <div
          className="relative flex items-center justify-center"
          style={{
            minWidth:  "min(90vw, 520px)",
            minHeight: 130,
          }}
        >
          <AnimatePresence mode="wait">
            {!showTag ? (
              /* greeting word */
              <motion.div
                key={`word-${idx}`}
                className="flex items-end justify-center gap-[1px]"
                style={{ perspective: 750 }}
              >
                {current.word.split("").map((ch, i) => (
                  <GradientLetter
                    key={i}
                    char={ch}
                    index={i}
                    gradient={current.gradient}
                  />
                ))}
              </motion.div>
            ) : (
              /* closing tag */
              <motion.div
                key="closing-tag"
                className="flex items-end justify-center"
                style={{ perspective: 750 }}
              >
                {TAG_STR.split("").map((ch, i) => (
                  <TagChar key={i} char={ch} index={i} />
                ))}
                <Cursor />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Shimmer bar */}
        <ShimmerBar />

        {/* Label */}
        <AnimatePresence>
          {!showTag && (
            <motion.p
              key="label"
              variants={labelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="font-mono text-[11px] tracking-[0.3em] uppercase select-none"
              style={{ color: "#38bdf8" }}
            >
              loading portfolio
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}