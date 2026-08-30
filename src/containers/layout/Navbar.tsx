'use client';

import { navbarSection } from '@/lib/content/navbar';
import { author } from '@/lib/content/portfolio';
import useWindowWidth from '@/lib/hooks/use-window-width';
import { getBreakpointsWidth } from '@/lib/utils/helper';
import { Button, DarkModeButton, Link as CLink, NavButton } from '@/components';
import { fadeIn, slideIn } from '@/styles/animations';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState, useCallback, useRef } from 'react';

// ─── Scroll-hide logic ────────────────────────────────────────────────────────

const useScrollHide = (enabled: boolean, id = 'navbar', offset = 80) => {
  useEffect(() => {
    if (!enabled) {
      const nav = document.getElementById(id);
      if (nav) nav.style.top = '0';
      return;
    }
    let prev = window.scrollY;
    const handler = () => {
      const nav = document.getElementById(id);
      if (!nav) return;
      const cur = window.scrollY;
      nav.style.top = cur > prev && cur > offset ? `-${offset}px` : '0';
      prev = cur;
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [enabled, id, offset]);
};

// ─── Magnetic hover effect for logo ──────────────────────────────────────────

const MagneticLogo = ({ name }: { name: string }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href="/#hero"
      aria-label={`${name} — home`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="relative group inline-flex items-center gap-2 select-none"
    >
      {/* Monogram badge */}
      <span className="
        relative flex items-center justify-center
        w-8 h-8 rounded-lg overflow-hidden
        bg-gradient-to-br from-accent/90 to-accent
        shadow-[0_2px_8px_rgba(0,0,0,0.18)]
        text-white font-bold text-sm tracking-tight
        transition-transform duration-300 group-hover:scale-110
      ">
        {name.charAt(0).toUpperCase()}
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </span>

      {/* Full name */}
      <span className="
        font-signature text-xl text-slate-800 dark:text-white
        capitalize tracking-tight
        transition-colors duration-200 group-hover:text-accent
      ">
        {name}
      </span>
    </motion.a>
  );
};

// ─── NavItem with animated underline indicator ────────────────────────────────

type NavItemProps = {
  href?: string;
  children: React.ReactNode;
  index: number;
  delay: number;
  onClick?: () => void;
  mobile?: boolean;
};

const NavItem = ({ href, children, onClick, index, delay, mobile }: NavItemProps) => {
  const [hovered, setHovered] = useState(false);

  if (mobile) {
    return (
      <motion.li
        variants={slideIn({ delay: delay + index * 0.06, direction: 'down' })}
        initial="hidden"
        animate="show"
        className="list-none"
      >
        <CLink
          href={href || `/#${children}`}
          onClick={onClick}
          className="
            group flex items-center gap-3 px-4 py-3 rounded-xl
            text-slate-700 dark:text-slate-200 font-medium text-[15px]
            hover:bg-accent/8 dark:hover:bg-accent/12
            hover:text-accent dark:hover:text-accent
            transition-all duration-200 relative overflow-hidden
          "
        >
          {/* left accent bar */}
          <span className="
            absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-accent
            scale-y-0 group-hover:scale-y-100 origin-center
            transition-transform duration-250
          " />
          <span className="relative z-10">{children}</span>
        </CLink>
      </motion.li>
    );
  }

  return (
    <motion.li
      variants={slideIn({ delay: delay + index / 10, direction: 'down' })}
      initial="hidden"
      animate="show"
      className="list-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <CLink
        href={href || `/#${children}`}
        onClick={onClick}
        className="
          relative block px-3 py-1.5
          text-[13.5px] font-medium tracking-wide
          text-slate-600 dark:text-slate-300
          hover:text-slate-900 dark:hover:text-white
          transition-colors duration-200
        "
      >
        {children}
        {/* Animated underline */}
        <motion.span
          className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-accent origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        />
      </CLink>
    </motion.li>
  );
};

// ─── Progress bar ─────────────────────────────────────────────────────────────

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handler = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="absolute bottom-0 inset-x-0 h-[2px] bg-slate-200/50 dark:bg-slate-700/40 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-accent/80 via-accent to-accent/60 origin-left"
        style={{ scaleX: progress / 100 }}
        transition={{ ease: 'linear', duration: 0.05 }}
      />
    </div>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────

const Navbar = () => {
  const { cta, navLinks } = navbarSection;
  const [navbarCollapsed, setNavbarCollapsed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const windowWidth = useWindowWidth();
  const md = getBreakpointsWidth('md');
  const isMobile = windowWidth <= md;
  const ANIMATION_DELAY = isMobile ? 0 : 0.8;

  const close = useCallback(() => setNavbarCollapsed(false), []);
  const toggle = useCallback(() => setNavbarCollapsed((p) => !p), []);

  useScrollHide(!navbarCollapsed);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navbarCollapsed && isMobile ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [navbarCollapsed, isMobile]);

  return (
    <>
      <motion.header
        id="navbar"
        variants={fadeIn(0.5)}
        initial="hidden"
        animate="show"
        className={`
          fixed inset-x-0 top-0 z-50
          transition-[background-color,box-shadow,border-color,transform] duration-350 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${scrolled
            ? 'bg-white/75 dark:bg-slate-950/75 backdrop-blur-2xl backdrop-saturate-150 border-b border-slate-200/70 dark:border-white/[0.06] shadow-[0_1px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_20px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'}
        `}
      >
        <div className="
          flex items-center justify-between
          max-w-6xl mx-auto px-5 sm:px-8 py-[14px]
        ">
          {/* ── Logo ── */}
          <motion.div
            variants={slideIn({ delay: 0.3, direction: 'down' })}
            initial="hidden"
            animate="show"
          >
            <MagneticLogo name={author.name} />
          </motion.div>

          {/* ── Desktop nav ── */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center">
            {/* Pill background container */}
            <div className="
              flex items-center gap-0.5
              bg-slate-100/60 dark:bg-slate-800/50
              border border-slate-200/70 dark:border-slate-700/50
              rounded-full px-2 py-1.5
              backdrop-blur-sm
            ">
              <ul className="flex items-center gap-0.5 list-none">
                {navLinks.map(({ name, url }, i) => (
                  <NavItem key={name} href={url} index={i} delay={ANIMATION_DELAY}>
                    {name}
                  </NavItem>
                ))}
              </ul>
            </div>

            {/* Action area */}
            <div className="flex items-center gap-2.5 ml-4">
              <DarkModeButton
                variants={slideIn({
                  delay: ANIMATION_DELAY + (navLinks.length + 1) / 10,
                  direction: 'down',
                })}
                initial="hidden"
                animate="show"
              />
              {cta && (
                <motion.div
                  variants={slideIn({
                    delay: ANIMATION_DELAY + navLinks.length / 10,
                    direction: 'down',
                  })}
                  initial="hidden"
                  animate="show"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    type="link"
                    href={cta.url}
                    sameTab={cta?.sameTab}
                    className="
                      !px-4 !py-2 !text-sm !font-semibold !rounded-full
                      shadow-[0_2px_12px_rgba(0,0,0,0.12)]
                      hover:shadow-[0_4px_20px_rgba(0,0,0,0.18)]
                      transition-shadow duration-200
                    "
                  >
                    {cta.title}
                  </Button>
                </motion.div>
              )}
            </div>
          </nav>

          {/* ── Mobile controls ── */}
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
        </div>

        {/* Scroll progress bar */}
        {scrolled && <ScrollProgress />}
      </motion.header>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {navbarCollapsed && isMobile && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
            />

            {/* Drawer */}
            <motion.nav
              key="mobile-menu"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="
                fixed top-[68px] left-3 right-3 z-50
                rounded-2xl md:hidden
                bg-white/96 dark:bg-slate-900/96
                backdrop-blur-2xl backdrop-saturate-150
                border border-slate-100/80 dark:border-white/[0.07]
                shadow-[0_8px_40px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.08)]
                dark:shadow-[0_8px_40px_rgba(0,0,0,0.5)]
                overflow-hidden
              "
            >
              {/* Top accent line */}
              <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-80" />

              <div className="p-4">
                <ul className="flex flex-col gap-0.5">
                  {navLinks.map(({ name, url }, i) => (
                    <NavItem
                      key={name}
                      href={url}
                      index={i}
                      delay={0}
                      onClick={close}
                      mobile
                    >
                      {name}
                    </NavItem>
                  ))}
                </ul>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent my-4" />

                {/* Footer row */}
                <div className="flex items-center justify-between px-1">
                  {cta && (
                    <Button
                      type="link"
                      href={cta.url}
                      sameTab={cta?.sameTab}
                      className="!text-sm !px-4 !py-2 !rounded-full"
                    >
                      {cta.title}
                    </Button>
                  )}
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 tracking-wider uppercase font-medium">
                    Portfolio
                  </p>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;