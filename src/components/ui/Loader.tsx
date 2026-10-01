'use client';

import { author } from '@/lib/content/portfolio';

import VKMonogram from './VKMonogram';
import { Icon } from '@iconify/react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  Variants,
} from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   Types & Configuration
   ───────────────────────────────────────────────────────────────────────────── */

interface LoaderProps {
  onComplete?: () => void;
}

type RevealStage = 'monogram' | 'name' | 'ready';

interface TimelineStep {
  id: number;
  label: string;
  threshold: number;
}

const TIMELINE_STEPS: TimelineStep[] = [
  { id: 1, label: 'Initializing Environment', threshold: 18 },
  { id: 2, label: 'Loading Architecture & Assets', threshold: 48 },
  { id: 3, label: 'Compiling Reactive Interface', threshold: 82 },
  { id: 4, label: 'System Ready', threshold: 100 },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Animation Variants (Cinematic Physics)
   ───────────────────────────────────────────────────────────────────────────── */

const letterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: 'blur(12px)',
    scale: 0.9,
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      delay: 0.08 + i * 0.035,
      type: 'spring',
      stiffness: 190,
      damping: 18,
    },
  }),
};

const cardContainerVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 20,
    filter: 'blur(16px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 1.06,
    filter: 'blur(28px)',
    transition: {
      duration: 0.7,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component: Ambient Interactive Aurora Background
   ───────────────────────────────────────────────────────────────────────────── */

interface AuroraBlobProps {
  color: string;
  size: number;
  initialX: number;
  initialY: number;
  mouseX: any;
  mouseY: any;
  depth: number;
}

const AuroraBlob: React.FC<AuroraBlobProps> = ({
  color,
  size,
  initialX,
  initialY,
  mouseX,
  mouseY,
  depth,
}) => {
  const x = useTransform(mouseX, (v: number) => initialX + v * depth);
  const y = useTransform(mouseY, (v: number) => initialY + v * depth);

  return (
    <motion.div
      style={{
        x,
        y,
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      }}
      className="pointer-events-none absolute rounded-full opacity-30 mix-blend-screen filter blur-[80px]"
      animate={{
        scale: [1, 1.14, 0.92, 1.08, 1],
      }}
      transition={{
        duration: 16 + depth * 10,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component: Radial HUD Progress Ring
   ───────────────────────────────────────────────────────────────────────────── */

const ProgressDial: React.FC<{ progress: number }> = ({ progress }) => {
  const radius = 22;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center select-none">
      <svg className="w-14 h-14 -rotate-90 transform">
        <circle
          cx="28"
          cy="28"
          r={radius}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <motion.circle
          cx="28"
          cy="28"
          r={radius}
          stroke="url(#dialGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          style={{ transition: 'stroke-dashoffset 0.16s ease-out' }}
        />
        <defs>
          <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="font-mono text-xs font-bold text-slate-100 tabular-nums">
          {Math.round(progress)}
          <span className="text-[9px] text-accent font-normal">%</span>
        </span>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component: Magnetic Skip Button
   ───────────────────────────────────────────────────────────────────────────── */

const MagneticSkipButton: React.FC<{ onSkip: () => void }> = ({ onSkip }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 16 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.28);
    y.set((e.clientY - cy) * 0.28);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSkip}
      className="group relative flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-700/60 bg-slate-900/60 hover:bg-slate-800/80 hover:border-slate-500/80 backdrop-blur-xl transition-all duration-300 shadow-lg hover:shadow-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label="Skip introductory sequence"
    >
      <span className="font-mono text-[11px] font-medium tracking-widest uppercase text-slate-400 group-hover:text-slate-200 transition-colors">
        Skip Intro
      </span>
      <kbd className="px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold bg-slate-800 text-slate-300 border border-slate-700/80 group-hover:border-accent/40 group-hover:text-accent transition-colors">
        ESC
      </kbd>
    </motion.button>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Main Loader Component
   ───────────────────────────────────────────────────────────────────────────── */

export default function Loader({ onComplete }: LoaderProps) {
  const prefersReduced = useReducedMotion();
  const [progressVal, setProgressVal] = useState<number>(0);
  const [stage, setStage] = useState<RevealStage>('monogram');
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Mouse tilt & Parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  // 3D Card tilt transformations
  const cardRotateX = useTransform(smoothMouseY, [-300, 300], [8, -8]);
  const cardRotateY = useTransform(smoothMouseX, [-300, 300], [-8, 8]);

  // Spring-interpolated numeric progress
  const targetProgress = useMotionValue(0);
  const animatedProgress = useSpring(targetProgress, {
    stiffness: 42,
    damping: 18,
    mass: 0.9,
  });

  // Track progress value for reactive triggers
  useEffect(() => {
    return animatedProgress.on('change', (latest) => {
      const clamped = Math.min(100, Math.max(0, latest));
      setProgressVal(clamped);

      // Trigger reveal stages harmoniously with progress milestones
      if (clamped >= 22 && stage === 'monogram') {
        setStage('name');
      } else if (clamped >= 95 && stage !== 'ready') {
        setStage('ready');
      }
    });
  }, [animatedProgress, stage]);

  // Execute realistic progress timeline simulation
  useEffect(() => {
    if (prefersReduced) {
      targetProgress.set(100);
      return;
    }

    const t1 = setTimeout(() => targetProgress.set(28), 150);
    const t2 = setTimeout(() => targetProgress.set(62), 650);
    const t3 = setTimeout(() => targetProgress.set(88), 1250);
    const t4 = setTimeout(() => targetProgress.set(100), 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [targetProgress, prefersReduced]);

  // Completion sequence when progress reaches 100%
  const finishLoading = useCallback(() => {
    setIsExiting(true);
    const timer = setTimeout(() => {
      setIsFinished(true);
      onComplete?.();
    }, 650);
    return () => clearTimeout(timer);
  }, [onComplete]);

  useEffect(() => {
    if (progressVal >= 100) {
      const exitTimer = setTimeout(() => {
        finishLoading();
      }, 450);
      return () => clearTimeout(exitTimer);
    }
  }, [progressVal, finishLoading]);

  // Mouse move listener for smooth 3D tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(e.clientX - cx);
      mouseY.set(e.clientY - cy);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Escape key shortcut to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishLoading();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishLoading]);

  // Floating particle constellation data
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2.5 + 1,
        duration: Math.random() * 12 + 10,
        delay: Math.random() * -10,
      })),
    []
  );

  if (isFinished) return null;

  return (
    <motion.div
      variants={cardContainerVariants}
      initial="hidden"
      animate={isExiting ? 'exit' : 'visible'}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#030712] select-none"
      style={{ perspective: 1200 }}
    >
      {/* ── Layer 1: Multi-Axis Reactive Aurora Blobs ───────────────────── */}
      <AuroraBlob
        color="#0ea5e9"
        size={540}
        initialX={-140}
        initialY={-120}
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        depth={0.06}
      />
      <AuroraBlob
        color="#6366f1"
        size={600}
        initialX={180}
        initialY={140}
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        depth={-0.08}
      />
      <AuroraBlob
        color="#10b981"
        size={420}
        initialX={-80}
        initialY={220}
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        depth={0.04}
      />
      <AuroraBlob
        color="#8b5cf6"
        size={460}
        initialX={200}
        initialY={-160}
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        depth={-0.05}
      />

      {/* ── Layer 2: Floating Micro-Particles ───────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-sky-400/40"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 8px rgba(56,189,248,0.5)',
            }}
            animate={{
              y: [0, -35, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ── Layer 3: High-Frequency Film Grain Overlay ───────────────────── */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.035] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="loader-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#loader-grain)" />
      </svg>

      {/* ── Layer 4: Deep Vignette Mask ─────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 20%, rgba(3, 7, 18, 0.75) 100%)',
        }}
      />

      {/* ── Layer 5: Floating 3D Glassmorphic HUD Panel ─────────────────── */}
      <motion.div
        style={{
          rotateX: cardRotateX,
          rotateY: cardRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="
          relative z-10 w-[92vw] max-w-[540px]
          rounded-3xl p-7 sm:p-9
          bg-slate-950/70 dark:bg-[#070b14]/80
          backdrop-blur-3xl backdrop-saturate-150
          border border-white/[0.12]
          shadow-[0_24px_80px_-12px_rgba(0,0,0,0.85),0_0_40px_rgba(56,189,248,0.1)]
          transition-shadow duration-500
        "
      >
        {/* Animated Specular Edge Light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent"
        />

        {/* Ambient Top Glow Beacon */}
        <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-sky-500/20 blur-3xl rounded-full" />

        {/* ── Header Telemetry Bar ──────────────────────────────────────── */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
              System Core
            </span>
          </div>

          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
            <Icon icon="solar:shield-check-bold" className="text-accent w-3.5 h-3.5" />
            <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
              Production Build
            </span>
          </div>
        </div>

        {/* ── Reveal Sequence Center Stage ───────────────────────────────── */}
        <div className="relative min-h-[140px] flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {stage === 'monogram' ? (
              <motion.div
                key="monogram"
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.1, filter: 'blur(12px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-3"
              >
                {/* Monogram Badge */}
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/20 flex items-center justify-center shadow-2xl shadow-sky-500/20">
                  <VKMonogram size={34} className="relative z-10 drop-shadow-[0_2px_12px_rgba(56,189,248,0.5)]" />
                  <div className="absolute inset-0 rounded-2xl bg-accent/20 animate-pulse pointer-events-none" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Initializing Portfolio
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="author-details"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                {/* Animated Name Reveal */}
                <div className="flex items-center justify-center overflow-hidden">
                  {author.name.split('').map((char, index) => (
                    <motion.span
                      key={`char-${index}`}
                      custom={index}
                      variants={letterVariants}
                      initial="hidden"
                      animate="visible"
                      className={`
                        font-heading text-3xl sm:text-4xl font-extrabold tracking-tight
                        ${char === ' ' ? 'w-2.5' : ''}
                        bg-gradient-to-r from-white via-slate-100 to-sky-300
                        bg-clip-text text-transparent
                      `}
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>

                {/* Subtitle / Architectural Role */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="mt-2.5 font-mono text-xs sm:text-sm text-slate-400 font-medium tracking-wide"
                >
                  Full-Stack Developer & Software Engineer
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Architecture Pipeline Timeline ────────────────────────────── */}
        <div className="mt-6 pt-6 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
            {TIMELINE_STEPS.map((step) => {
              const isPassed = progressVal >= step.threshold;
              const isCurrent =
                progressVal < step.threshold &&
                (step.id === 1 || progressVal >= TIMELINE_STEPS[step.id - 2].threshold);

              return (
                <div
                  key={step.id}
                  className="flex items-center gap-2 text-[11px] font-mono transition-colors duration-200"
                >
                  {isPassed ? (
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      ✓
                    </span>
                  ) : isCurrent ? (
                    <span className="relative flex h-2 w-2 shrink-0 ml-0.5 mr-1">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500" />
                    </span>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 shrink-0 ml-1 mr-1" />
                  )}
                  <span
                    className={`truncate ${
                      isPassed
                        ? 'text-slate-300 font-medium'
                        : isCurrent
                        ? 'text-sky-300 font-semibold'
                        : 'text-slate-600'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ── Bottom HUD Footer (Status & Progress Dial) ────────────────── */}
          <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
            <div>
              <p className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider">
                {stage === 'ready'
                  ? 'Ready For Launch'
                  : progressVal > 50
                  ? 'Compiling Viewport'
                  : 'Bootstrapping Modules'}
              </p>
              <p className="font-mono text-[10px] text-slate-500 tracking-wide mt-0.5">
                {stage === 'ready'
                  ? 'Transitioning to main workspace'
                  : 'Preparing high-fidelity assets'}
              </p>
            </div>

            <ProgressDial progress={progressVal} />
          </div>
        </div>
      </motion.div>

      {/* ── Layer 6: Floating Magnetic Skip Button ──────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <MagneticSkipButton onSkip={finishLoading} />
      </div>
    </motion.div>
  );
}