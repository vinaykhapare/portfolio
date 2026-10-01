'use client';

import { socialSection } from '@/lib/content/social';

import { SocialIcon } from '@/components';

import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useRef, useState } from 'react';

/* ─────────────────────────── Types & Metadata Parser ─────────────────────────── */

type Props = {
  className?: string;
  iconSize?: number;
  showTooltips?: boolean;
  tooltipPosition?: 'top' | 'bottom';
  enableDockMagnification?: boolean;
};

interface PlatformMeta {
  name: string;
  color: string;
  gradient: string;
}

/** Comprehensive, ultra-accurate platform parser with custom color palettes */
const getPlatformMeta = (url: string): PlatformMeta => {
  const u = url.toLowerCase();

  if (u.includes('github.com'))
    return { name: 'GitHub', color: '#38bdf8', gradient: 'from-sky-400/20 via-indigo-500/10 to-transparent' };
  if (u.includes('linkedin.com'))
    return { name: 'LinkedIn', color: '#0077b5', gradient: 'from-cyan-500/20 via-blue-600/10 to-transparent' };
  if (u.includes('x.com') || u.includes('twitter.com'))
    return { name: 'X / Twitter', color: '#f43f5e', gradient: 'from-rose-500/20 via-pink-600/10 to-transparent' };
  if (u.includes('instagram.com'))
    return { name: 'Instagram', color: '#e1306c', gradient: 'from-fuchsia-500/20 via-rose-500/10 to-transparent' };
  if (u.includes('youtube.com'))
    return { name: 'YouTube', color: '#ff0000', gradient: 'from-red-500/20 via-rose-600/10 to-transparent' };
  if (u.includes('dribbble.com'))
    return { name: 'Dribbble', color: '#ea4c89', gradient: 'from-pink-500/20 via-rose-500/10 to-transparent' };
  if (u.includes('medium.com'))
    return { name: 'Medium', color: '#10b981', gradient: 'from-emerald-500/20 via-teal-600/10 to-transparent' };
  if (u.includes('discord.com') || u.includes('discord.gg'))
    return { name: 'Discord', color: '#5865f2', gradient: 'from-indigo-500/20 via-blue-600/10 to-transparent' };
  if (u.includes('figma.com'))
    return { name: 'Figma', color: '#f24e1e', gradient: 'from-orange-500/20 via-purple-600/10 to-transparent' };

  return { name: 'Social Profile', color: '#38bdf8', gradient: 'from-sky-500/20 via-indigo-500/10 to-transparent' };
};

/* ─────────────────────────── Motion Spring Configs ─────────────────────────── */

const springConfig = { stiffness: 320, damping: 22, mass: 0.4 };
const tiltSpringConfig = { stiffness: 400, damping: 25 };

/* ─────────────────────────── Sub-Component: 3D Interactive Item ─────────────────────────── */

function SocialItem({
  icon,
  url,
  iconSize,
  showTooltips,
  tooltipPosition,
  mouseX,
  enableDockMagnification,
}: {
  icon: string;
  url: string;
  iconSize: number;
  showTooltips: boolean;
  tooltipPosition: 'top' | 'bottom';
  mouseX: MotionValue<number>;
  enableDockMagnification: boolean;
}) {
  const { name: platform, color, gradient } = getPlatformMeta(url);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const ref = useRef<HTMLAnchorElement | null>(null);

  /* 3D Dynamic Card Tilt Offsets */
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);

  const rotateX = useSpring(useTransform(cardY, [-25, 25], [18, -18]), tiltSpringConfig);
  const rotateY = useSpring(useTransform(cardX, [-25, 25], [-18, 18]), tiltSpringConfig);

  /* Spotlight cursor position for inner reflection glow */
  const spotX = useSpring(useTransform(cardX, [-25, 25], [0, 100]), tiltSpringConfig);
  const spotY = useSpring(useTransform(cardY, [-25, 25], [0, 100]), tiltSpringConfig);

  /* macOS Dock Magnification Distance Physics */
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const dockScale = useTransform(
    distance,
    [-120, 0, 120],
    enableDockMagnification ? [1, 1.28, 1] : [1, 1, 1]
  );
  const scale = useSpring(dockScale, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    cardX.set(e.clientX - centerX);
    cardY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    cardX.set(0);
    cardY.set(0);
  };

  const isVisible = isHovered || isFocused;

  return (
    <li className="list-none relative my-1">
      <motion.a
        ref={ref}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit Vinay's ${platform}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          scale,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          perspective: 800,
        }}
        className="
          group relative flex items-center justify-center
          w-12 h-12 rounded-2xl
          border border-slate-200/80 dark:border-white/10
          bg-white/80 dark:bg-slate-900/60
          text-slate-600 dark:text-slate-400
          backdrop-blur-xl shadow-lg shadow-slate-950/5 dark:shadow-none
          transition-colors duration-300
          hover:text-slate-950 dark:hover:text-white
          hover:border-slate-300 dark:hover:border-white/25
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
        "
        whileTap={{ scale: 0.92 }}
      >
        {/* Dynamic 3D Spotlight Gradient Beam */}
        <motion.span
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${spotX}% ${spotY}%, ${color}25 0%, transparent 65%)`,
          }}
        />

        {/* Brand Accent Ambient Mesh Overlay */}
        <span
          className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />

        {/* Dynamic Micro Brand Ring Highlight */}
        <span
          className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-300"
          style={{
            borderColor: isHovered ? `${color}40` : 'transparent',
          }}
        />

        {/* Elevated Dynamic Icon Layer */}
        <motion.span
          className="relative z-10 flex items-center justify-center"
          style={{ transform: 'translateZ(12px)' }}
          animate={{
            scale: isHovered ? 1.14 : 1,
            rotate: isHovered ? [0, -8, 8, 0] : 0,
          }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <SocialIcon icon={icon} size={iconSize} />
        </motion.span>

        {/* Expanding Ring Ripple Impulse */}
        <AnimatePresence>
          {isHovered && (
            <motion.span
              className="pointer-events-none absolute inset-0 rounded-2xl border"
              style={{ borderColor: color }}
              initial={{ opacity: 0.6, scale: 1 }}
              animate={{ opacity: 0, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </motion.a>

      {/* Floating Micro Tooltip */}
      {showTooltips && (
        <AnimatePresence>
          {isVisible && (
            <motion.div
              initial={{
                opacity: 0,
                y: tooltipPosition === 'top' ? 8 : -8,
                scale: 0.88,
              }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                y: tooltipPosition === 'top' ? 4 : -4,
                scale: 0.88,
              }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className={`
                pointer-events-none absolute left-1/2 -translate-x-1/2 z-30
                px-2.5 py-1 rounded-lg
                font-mono text-[10px] font-bold uppercase tracking-wider
                bg-slate-900/95 text-slate-100 dark:bg-slate-100 dark:text-slate-900
                border border-slate-700/50 dark:border-slate-300/50
                shadow-2xl shadow-slate-950/30 backdrop-blur-md whitespace-nowrap
                ${tooltipPosition === 'top' ? 'bottom-full mb-3' : 'top-full mt-3'}
              `}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                <span>{platform}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </li>
  );
}

/* ─────────────────────────── Main Component Export ─────────────────────────── */

const SocialLinks = ({
  className = '',
  iconSize = 20,
  showTooltips = true,
  tooltipPosition = 'top',
  enableDockMagnification = true,
}: Props) => {
  const { socialLinks } = socialSection;
  const mouseX = useMotionValue(Infinity);

  return (
    <nav aria-label="Social media profiles navigation">
      <motion.ul
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`flex items-center gap-3.5 px-3 py-1.5 rounded-3xl bg-slate-100/40 dark:bg-slate-950/40 border border-slate-200/50 dark:border-white/5 backdrop-blur-2xl ${className}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {socialLinks.map(({ icon, url }) => (
          <SocialItem
            key={url}
            icon={icon}
            url={url}
            iconSize={iconSize}
            showTooltips={showTooltips}
            tooltipPosition={tooltipPosition}
            mouseX={mouseX}
            enableDockMagnification={enableDockMagnification}
          />
        ))}
      </motion.ul>
    </nav>
  );
};

export default SocialLinks;