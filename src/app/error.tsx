'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error('App Router runtime error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="ledger-surface p-8 max-w-md w-full space-y-4">
        <span className="font-mono text-xs text-accent">Runtime error</span>
        <h2 className="heading-entry">Something went wrong</h2>
        <p className="text-sm text-ink-secondary leading-relaxed">
          An unexpected error occurred while rendering this route.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-accent text-accent-ink text-sm font-medium hover:opacity-90 transition-opacity duration-150 ease-out"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
