'use client';

import { useEffect, useRef } from 'react';

type Props = {
  className?: string;
};

const Cursor = ({ className = '' }: Props) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>();

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const loop = () => {
      const el = cursorRef.current;
      if (el) {
        el.style.left = `${posRef.current.x}px`;
        el.style.top = `${posRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`fixed w-[100%] h-[140%] z-30 pointer-events-none 
      -translate-x-1/2 -translate-y-1/2 bg-torch ${className}`}
      style={{
        left: '-200px',
        top: '-200px',
        transition: 'transform 0.2s ease',
      }}
    />
  );
};

export default Cursor;
