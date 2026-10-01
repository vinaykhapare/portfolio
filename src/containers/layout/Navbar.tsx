'use client';

import { navbarSection } from '@/lib/content/navbar';
import { author } from '@/lib/content/portfolio';
import useWindowWidth from '@/lib/hooks/use-window-width';
import { getBreakpointsWidth } from '@/lib/utils/helper';

import { Button, DarkModeButton, Link as CLink, NavButton } from '@/components';

import { Icon } from '@iconify/react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   Types & Utilities
   ───────────────────────────────────────────────────────────────────────────── */

const isResumeLink = (name: string, url?: string) => {
  const target = (url || name).toLowerCase();
  return target.includes('resume') || target.includes('cv');
};

import VKMonogram from '@/components/ui/VKMonogram';

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component 1: Magnetic Interactive Luxury Brand Logo
   ───────────────────────────────────────────────────────────────────────────── */

const MagneticLogo = ({ name }: { name: string }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.25 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <motion.a
      ref={ref}
      href="/#hero"
      aria-label={`${name} — home`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-flex items-center gap-3 select-none outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
    >
      {/* ── Luxury Frosted Squircle Monogram Container ───────────────── */}
      <div className="
        relative flex items-center justify-center
        w-10 h-10 sm:w-11 sm:h-11 rounded-2xl overflow-hidden
        bg-white/90 dark:bg-[#070b14]/90
        backdrop-blur-2xl backdrop-saturate-150
        border border-slate-200/90 dark:border-white/[0.12]
        shadow-sm dark:shadow-[0_8px_24px_rgba(0,0,0,0.5),0_0_16px_rgba(56,189,248,0.12)]
        transition-all duration-300
        group-hover:scale-105 group-hover:border-accent/50 dark:group-hover:border-accent/40
        group-hover:shadow-md dark:group-hover:shadow-[0_8px_30px_rgba(56,189,248,0.22)]
      ">
        {/* Subtle Ambient Back-Glow on Hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/15 via-sky-400/5 to-purple-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Edge Specular Highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 dark:via-white/20 to-transparent" />

        {/* The Geometric Vector Monogram */}
        <VKMonogram size={24} className="relative z-10 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_2px_8px_rgba(56,189,248,0.35)]" />
      </div>

      {/* ── Signature Name Branding (No Green Dot, No Status Badges) ──── */}
      <span className="font-signature text-2xl tracking-tight text-slate-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors duration-200 select-none">
        {name}
      </span>
    </motion.a>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component 2: Floating Nav Item with Liquid Active Pill & Glow
   ───────────────────────────────────────────────────────────────────────────── */

type DesktopNavItemProps = {
  name: string;
  url: string;
  isActive: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
};

const DesktopNavItem: React.FC<DesktopNavItemProps> = ({
  name,
  url,
  isActive,
  isHovered,
  onHover,
  onLeave,
}) => {
  return (
    <li
      className="relative list-none"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <CLink
        href={url || `/#${name.toLowerCase()}`}
        className={`
          relative z-10 block px-4 py-1.5 rounded-full
          font-mono text-xs font-semibold tracking-wider uppercase
          transition-colors duration-200 select-none
          outline-none focus-visible:ring-2 focus-visible:ring-accent
          ${
            isActive
              ? 'text-slate-950 dark:text-white font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }
        `}
      >
        {name}
      </CLink>

      {/* Persistent Active Pill */}
      {isActive && (
        <motion.div
          layoutId="navbar-active-pill"
          className="absolute inset-0 z-0 rounded-full bg-slate-200/80 dark:bg-white/[0.12] shadow-sm backdrop-blur-md border border-slate-300/60 dark:border-white/[0.14]"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        />
      )}

      {/* Dynamic Hover Glow (Subtle backlighting when browsing other items) */}
      <AnimatePresence>
        {isHovered && !isActive && (
          <motion.div
            layoutId="navbar-hover-glow"
            className="absolute inset-0 z-0 rounded-full bg-slate-200/50 dark:bg-white/[0.06] backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 30 }}
          />
        )}
      </AnimatePresence>
    </li>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component 3: Premium Holographic CTA Button
   ───────────────────────────────────────────────────────────────────────────── */

const HolographicCTA: React.FC<{ title: string; url: string }> = ({
  title,
  url,
}) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="group relative inline-flex items-center gap-2 p-[1px] rounded-full overflow-hidden shadow-md shadow-accent/15 hover:shadow-lg hover:shadow-accent/25 transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label="View and download curriculum vitae"
    >
      {/* Animated Conic Border Gradient */}
      <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#38bdf8_0%,#818cf8_50%,#38bdf8_100%)] opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Inner Core Glass Button */}
      <span className="relative z-10 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-900/90 dark:bg-[#070b14]/90 text-white font-mono text-xs font-semibold uppercase tracking-wider backdrop-blur-md transition-colors group-hover:bg-slate-900/80 dark:group-hover:bg-[#070b14]/80">
        <span>{title}</span>
        <Icon
          icon="solar:arrow-right-up-linear"
          width={13}
          height={13}
          className="text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </motion.a>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Sub-Component 4: Pinned High-Precision Scroll Progress Bar
   ───────────────────────────────────────────────────────────────────────────── */

const IslandProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="absolute -bottom-[1px] inset-x-8 h-[2px] overflow-hidden pointer-events-none rounded-full">
      <motion.div
        className="h-full bg-gradient-to-r from-sky-400 via-accent to-emerald-400 origin-left shadow-[0_0_8px_rgba(56,189,248,0.8)]"
        style={{ scaleX }}
      />
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Main Navbar Component
   ───────────────────────────────────────────────────────────────────────────── */

const Navbar = () => {
  const { cta, navLinks } = navbarSection;
  const [navbarCollapsed, setNavbarCollapsed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const windowWidth = useWindowWidth();
  const md = getBreakpointsWidth('md');
  const isMobile = windowWidth <= md;

  const close = useCallback(() => setNavbarCollapsed(false), []);
  const toggle = useCallback(() => setNavbarCollapsed((p) => !p), []);

  const { scrollY } = useScroll();

  // Dynamic Scroll Sensitivity
  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setScrolled(latest > 20);
    });
  }, [scrollY]);

  // Prevent Background Scrolling on Mobile Menu Open
  useEffect(() => {
    document.body.style.overflow = navbarCollapsed && isMobile ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navbarCollapsed, isMobile]);

  // Real-Time Active Section Observer
  useEffect(() => {
    const sectionIds = ['hero', ...navLinks.map((l) => l.name.toLowerCase())];

    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 220;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollObserver, { passive: true });
    handleScrollObserver();
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, [navLinks]);

  // Clean, non-resume nav links for the primary pill dock
  const desktopLinks = useMemo(
    () => navLinks.filter((link) => !isResumeLink(link.name, link.url)),
    [navLinks]
  );

  return (
    <>
      <header
        id="navbar"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'py-3 sm:py-3.5' : 'py-5 sm:py-6'
        }`}
      >
        {/* Floating Island Container */}
        <motion.div
          layout
          className={`
            relative mx-auto flex items-center justify-between
            transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
            ${
              scrolled
                ? 'max-w-5xl rounded-full sm:rounded-2xl px-5 sm:px-6 py-2.5 bg-white/85 dark:bg-[#070b14]/85 backdrop-blur-3xl backdrop-saturate-150 border border-slate-200/90 dark:border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.5),0_0_1px_1px_rgba(255,255,255,0.08)]'
                : 'max-w-6xl px-4 sm:px-8 py-1 bg-transparent border-transparent'
            }
          `}
        >
          {/* Top Hardware Specular Highlight Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent/40 dark:via-sky-400/30 to-transparent"
          />

          {/* ── 1. Interactive Logo ── */}
          <MagneticLogo name={author.name} />

          {/* ── 2. Desktop Floating Navigation Dock ── */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1.5"
          >
            {/* Pill Dock Island */}
            <div className="relative flex items-center bg-slate-100/70 dark:bg-white/[0.04] p-1.5 rounded-full border border-slate-200/70 dark:border-white/[0.08] backdrop-blur-md shadow-inner">
              <ul className="flex items-center gap-0.5 list-none">
                {desktopLinks.map(({ name, url }, i) => {
                  const sectionKey = name.toLowerCase();
                  const isActive = activeSection === sectionKey;

                  return (
                    <DesktopNavItem
                      key={name}
                      name={name}
                      url={url}
                      isActive={isActive}
                      isHovered={hoveredIdx === i}
                      onHover={() => setHoveredIdx(i)}
                      onLeave={() => setHoveredIdx(null)}
                    />
                  );
                })}
              </ul>
            </div>

            {/* Actions / Theme Toggle & CTA */}
            <div className="flex items-center gap-3 pl-3 ml-2 border-l border-slate-200/80 dark:border-white/10">
              <DarkModeButton />

              {cta && (
                <HolographicCTA
                  title={cta.title}
                  url={cta.url}
                />
              )}
            </div>
          </nav>

          {/* ── 3. Mobile Trigger Controls ── */}
          <div className="flex md:hidden items-center gap-2">
            <DarkModeButton />
            <motion.div whileTap={{ scale: 0.9 }}>
              <NavButton
                onClick={toggle}
                navbarCollapsed={navbarCollapsed}
                aria-expanded={navbarCollapsed}
                aria-controls="mobile-menu"
              />
            </motion.div>
          </div>

          {/* ── 4. Dynamic Pinned Progress Bar ── */}
          {scrolled && <IslandProgressBar />}
        </motion.div>
      </header>

      {/* ── Mobile Full-Scale Glass Drawer ── */}
      <AnimatePresence>
        {navbarCollapsed && isMobile && (
          <>
            {/* Ambient Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md md:hidden"
            />

            {/* Floating Glass Sheet */}
            <motion.nav
              key="mobile-drawer"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="
                fixed top-20 left-4 right-4 z-50
                rounded-3xl md:hidden
                bg-white/95 dark:bg-[#070b14]/95
                backdrop-blur-3xl backdrop-saturate-150
                border border-slate-200/90 dark:border-white/[0.12]
                shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                p-6 overflow-hidden
              "
            >
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/80 dark:border-white/10">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                  Navigation
                </span>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                  Available for Hire
                </span>
              </div>

              {/* Navigation Links with Monospace Sequence Tags */}
              <ul className="flex flex-col gap-1.5 list-none">
                {navLinks.map(({ name, url }, i) => {
                  const sectionKey = name.toLowerCase();
                  const isActive = activeSection === sectionKey;

                  return (
                    <motion.li
                      key={name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <CLink
                        href={url || `/#${sectionKey}`}
                        onClick={close}
                        className={`
                          group flex items-center justify-between px-4 py-3.5 rounded-2xl
                          transition-all duration-200
                          ${
                            isActive
                              ? 'bg-accent/10 text-accent font-semibold border border-accent/20'
                              : 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-slate-400 group-hover:text-accent transition-colors">
                            0{i + 1}
                          </span>
                          <span className="text-sm">{name}</span>
                        </div>
                        <Icon
                          icon="solar:arrow-right-linear"
                          width={14}
                          height={14}
                          className="text-slate-400 group-hover:translate-x-1 group-hover:text-accent transition-all"
                        />
                      </CLink>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Bottom Drawer Actions */}
              <div className="mt-5 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-col gap-3">
                {cta && (
                  <Button
                    type="link"
                    href={cta.url}
                    sameTab={cta?.sameTab}
                    className="w-full text-center !py-3 !rounded-2xl !font-mono !text-xs !uppercase !tracking-wider shadow-lg shadow-accent/20"
                  >
                    {cta.title}
                  </Button>
                )}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;