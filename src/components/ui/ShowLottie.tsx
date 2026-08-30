'use client';

import { Player } from '@lottiefiles/react-lottie-player';
import { useRef, useEffect } from 'react';

type Props = {
  path: any;
  className?: string;
  playOnView?: boolean;
};

const ShowLottie = ({ path, className = '', playOnView = true }: Props) => {
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (!playOnView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!playerRef.current) return;
        if (entry.isIntersecting) {
          playerRef.current.play();
        } else {
          playerRef.current.pause();
        }
      },
      { threshold: 0.25 }
    );

    const el = playerRef.current?.container;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [playOnView]);

  return (
    <div
      className={`
        relative flex items-center justify-center
        w-full max-w-sm md:max-w-md
        drop-shadow-[0_0_40px_rgba(var(--color-accent-rgb),0.08)]
        ${className}
      `}
    >
      {/* Soft glow behind animation */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full
          bg-accent/5 blur-3xl scale-75 pointer-events-none"
      />
      <Player
        ref={playerRef}
        src={path}
        autoplay={!playOnView}
        loop
        className="relative z-10 w-full h-full"
      />
    </div>
  );
};

export default ShowLottie;