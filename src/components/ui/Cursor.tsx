'use client';

import { useEffect, useRef } from 'react';

type Props = {
  className?: string;
};

const Cursor = ({ className = '' }: Props) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const isMovingRef = useRef(false);

  useEffect(() => {
    // Check if user prefers reduced motion or is on touch device
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!isMovingRef.current) {
        isMovingRef.current = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const animate = () => {
      const el = cursorRef.current;
      if (!el) return;

      // Smooth lerp
      const dx = targetRef.current.x - posRef.current.x;
      const dy = targetRef.current.y - posRef.current.y;

      posRef.current.x += dx * 0.15;
      posRef.current.y += dy * 0.15;

      el.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;

      // Continue animating if still moving
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId = requestAnimationFrame(animate);
      } else {
        isMovingRef.current = false;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none z-30 transition-opacity duration-300 will-change-transform ${className}`}
      style={{
        transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%)',
      }}
    >
      <div className="w-[450px] h-[450px] rounded-full bg-accent/[0.07] dark:bg-accent/[0.09] blur-[90px]" />
    </div>
  );
};

export default Cursor;
