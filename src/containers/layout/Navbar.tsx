'use client';

import { navbarSection } from '@/lib/content/navbar';
import { author } from '@/lib/content/portfolio';
import useWindowWidth from '@/lib/hooks/use-window-width';
import { getBreakpointsWidth } from '@/lib/utils/helper';

import { DarkModeButton, Link as CLink, NavButton } from '@/components';
import VKMonogram from '@/components/ui/VKMonogram';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

const isResumeLink = (name: string, url?: string) => {
  const target = (url || name).toLowerCase();
  return target.includes('resume') || target.includes('cv');
};

type DesktopNavItemProps = {
  name: string;
  url: string;
  isActive: boolean;
  prefersReducedMotion: boolean | null;
};

const DesktopNavItem: React.FC<DesktopNavItemProps> = ({
  name,
  url,
  isActive,
  prefersReducedMotion,
}) => {
  return (
    <li className="relative list-none">
      <CLink
        href={url || `/#${name.toLowerCase()}`}
        className={`
          relative z-10 block px-3.5 py-1.5 rounded-md
          text-sm font-medium select-none
          transition-colors duration-150 ease-out
          ${isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'}
        `}
      >
        {name}
      </CLink>

      {isActive && (
        <motion.div
          layoutId="navbar-active-pill"
          className="absolute inset-0 z-0 rounded-md bg-surface border border-line"
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 420, damping: 34 }
          }
        />
      )}
    </li>
  );
};

const ResumeCTA: React.FC<{ title: string; url: string }> = ({ title, url }) => {
  const label = title.charAt(0).toUpperCase() + title.slice(1);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open resume PDF"
      className="
        resume-cta-shimmer group relative overflow-hidden
        inline-flex items-center gap-1.5 h-9 px-4 rounded-lg
        bg-accent text-accent-ink text-sm font-medium
        hover:opacity-90 active:scale-[0.98]
        transition-[opacity,transform] duration-150 ease-out
      "
    >
      <span className="relative z-10">{label}</span>
      <Icon
        icon="lucide:arrow-up-right"
        width={15}
        height={15}
        aria-hidden="true"
        className="relative z-10 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
};

const Navbar = () => {
  const { cta, navLinks } = navbarSection;
  const prefersReducedMotion = useReducedMotion();
  const [navbarCollapsed, setNavbarCollapsed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const windowWidth = useWindowWidth();
  const md = getBreakpointsWidth('md');
  const isMobile = windowWidth <= md;

  const close = useCallback(() => setNavbarCollapsed(false), []);
  const toggle = useCallback(() => setNavbarCollapsed((p) => !p), []);

  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setScrolled(latest > 16);
    });
  }, [scrollY]);

  useEffect(() => {
    document.body.style.overflow = navbarCollapsed && isMobile ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navbarCollapsed, isMobile]);

  useEffect(() => {
    const sectionIds = ['hero', ...navLinks.map((l) => l.name.toLowerCase())];

    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScrollObserver, { passive: true });
    handleScrollObserver();
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, [navLinks]);

  const desktopLinks = useMemo(
    () => navLinks.filter((link) => !isResumeLink(link.name, link.url)),
    [navLinks]
  );

  return (
    <>
      <header
        id="navbar"
        className={`sticky top-0 z-50 w-full bg-bg transition-[border-color] duration-150 ease-out ${
          scrolled ? 'border-b border-line' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 md:px-12">
          <a
            href="/#hero"
            aria-label={`${author.name} — home`}
            className="group/brand inline-flex items-center gap-3 text-ink transition-colors duration-150 ease-out"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink group-hover/brand:border-line-strong transition-colors duration-150 ease-out">
              <VKMonogram size={20} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-wordmark text-base font-semibold tracking-[-0.025em] text-ink group-hover/brand:text-accent transition-colors duration-150 ease-out">
                {author.name}
              </span>
              <span className="mt-1 font-sans text-xs text-ink-muted">
                Software Engineer
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-3">
            <ul className="flex items-center gap-1 rounded-lg bg-surface-recessed p-1 border border-line list-none">
              {desktopLinks.map(({ name, url }) => {
                const sectionKey = name.toLowerCase();
                return (
                  <DesktopNavItem
                    key={name}
                    name={name}
                    url={url}
                    isActive={activeSection === sectionKey}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                );
              })}
            </ul>

            <div className="flex items-center gap-2 pl-2 border-l border-line">
              <DarkModeButton />
              {cta && <ResumeCTA title={cta.title} url={cta.url} />}
            </div>
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <DarkModeButton />
            <NavButton onClick={toggle} navbarCollapsed={navbarCollapsed} />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {navbarCollapsed && isMobile && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-ink/40 md:hidden"
            />

            <motion.nav
              key="mobile-drawer"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-20 left-5 right-5 z-50 rounded-xl md:hidden bg-surface border border-line p-4"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-line">
                <span className="font-mono text-xs text-ink-muted">Navigation</span>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {navLinks.length.toString().padStart(2, '0')} sections
                </span>
              </div>

              <ul className="flex flex-col gap-1 list-none">
                {navLinks.map(({ name, url }, i) => {
                  const sectionKey = name.toLowerCase();
                  const isActive = activeSection === sectionKey;

                  return (
                    <li key={name}>
                      <CLink
                        href={url || `/#${sectionKey}`}
                        onClick={close}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 ${
                          isActive
                            ? 'bg-surface-recessed text-ink font-medium border border-line'
                            : 'text-ink-secondary hover:bg-surface-recessed hover:text-ink'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-ink-muted tabular-nums">
                            0{i + 1}
                          </span>
                          <span>{name}</span>
                        </span>
                        <Icon
                          icon="lucide:arrow-right"
                          width={14}
                          height={14}
                          aria-hidden="true"
                          className="text-ink-muted"
                        />
                      </CLink>
                    </li>
                  );
                })}
              </ul>

              {cta && (
                <div className="mt-4 pt-3 border-t border-line">
                  <a
                    href={cta.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className="resume-cta-shimmer relative overflow-hidden flex items-center justify-center gap-2 w-full h-10 rounded-lg bg-accent text-accent-ink text-sm font-medium"
                  >
                    <span className="relative z-10">
                      {cta.title.charAt(0).toUpperCase() + cta.title.slice(1)}
                    </span>
                    <Icon
                      icon="lucide:arrow-up-right"
                      width={15}
                      height={15}
                      aria-hidden="true"
                      className="relative z-10"
                    />
                  </a>
                </div>
              )}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
