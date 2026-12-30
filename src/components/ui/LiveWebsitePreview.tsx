'use client';

import { cn } from '@/lib/utils/helper';

import { Icon } from '@iconify/react';
import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface LiveWebsitePreviewProps {
  url: string;
  previewSrc: string;
  title: string;
  priority?: boolean;
  className?: string;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

const cleanHostname = (rawUrl: string): string => {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
};

export const LiveWebsitePreview = ({
  url,
  previewSrc,
  title,
  priority = false,
  className,
}: LiveWebsitePreviewProps) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const [mode, setMode] = useState<'preview' | 'interactive'>('preview');
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isIframeLoaded, setIsIframeLoaded] = useState<boolean>(false);
  const [iframeError, setIframeError] = useState<boolean>(false);

  const domain = useMemo(() => cleanHostname(url), [url]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.clientWidth);
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const toggleInteractiveMode = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMode((prev) => {
      if (prev === 'preview') {
        setIsIframeLoaded(false);
        setIframeError(false);
        return 'interactive';
      }
      setIsIframeLoaded(false);
      setIframeError(false);
      return 'preview';
    });
  }, []);

  const handleBackToPreview = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMode('preview');
    setIsIframeLoaded(false);
    setIframeError(false);
  }, []);

  const handleRefresh = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (mode === 'interactive') {
        setIsIframeLoaded(false);
        setIframeError(false);
        setIframeKey((k) => k + 1);
      }
    },
    [mode]
  );

  useEffect(() => {
    setMode('preview');
    setIsIframeLoaded(false);
    setIframeError(false);
  }, [url]);

  useEffect(() => {
    if (mode !== 'interactive' || isIframeLoaded || iframeError) return;

    const timeout = setTimeout(() => {
      setIframeError(true);
    }, 12000);

    return () => clearTimeout(timeout);
  }, [mode, isIframeLoaded, iframeError, iframeKey]);

  const scale =
    containerWidth > 0 ? Math.min(1, containerWidth / DESKTOP_WIDTH) : 0.5;
  const isFullWidth = containerWidth >= DESKTOP_WIDTH;

  return (
    <div
      className={cn(
        'relative rounded-lg overflow-hidden bg-surface-recessed border border-line',
        className
      )}
    >
      {/* Swiss Technical Frame Titlebar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-surface border-b border-line">
        <div className="flex items-center gap-2 min-w-0">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${domain} in new tab`}
            className="inline-flex items-center gap-1.5 min-w-0 font-mono text-xs text-ink-secondary hover:text-accent transition-colors duration-150 truncate"
          >
            <Icon
              icon="lucide:lock"
              width={12}
              height={12}
              aria-hidden="true"
              className="text-ink-muted shrink-0"
            />
            <span className="truncate">{domain}</span>
          </a>

          <span
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-xs bg-surface-recessed text-ink-muted shrink-0"
            title={
              mode === 'interactive'
                ? iframeError
                  ? `Embedding restricted on ${domain}`
                  : `Interactive live site (${domain})`
                : `Static homepage preview (${domain})`
            }
          >
            <span
              className={cn(
                'w-1.5 h-1.5 rounded-full',
                mode === 'interactive'
                  ? iframeError
                    ? 'bg-accent'
                    : isIframeLoaded
                      ? 'bg-emerald-600 dark:bg-emerald-400'
                      : 'bg-ink-muted'
                  : 'bg-ink-muted'
              )}
            />
            <span>
              {mode === 'interactive'
                ? iframeError
                  ? 'Blocked'
                  : 'Live'
                : 'Preview'}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {mode === 'interactive' && (
            <button
              type="button"
              onClick={handleRefresh}
              aria-label={`Reload live website for ${title}`}
              title="Reload live website"
              className="inline-flex items-center justify-center w-7 h-7 rounded text-ink-muted hover:text-ink hover:bg-surface-recessed transition-colors duration-150 cursor-pointer"
            >
              <Icon
                icon="lucide:refresh-cw"
                width={13}
                height={13}
                aria-hidden="true"
                className={cn(
                  !isIframeLoaded && !iframeError && 'animate-spin text-accent'
                )}
              />
            </button>
          )}

          <button
            type="button"
            onClick={toggleInteractiveMode}
            aria-label={
              mode === 'preview'
                ? `Load interactive Live Preview for ${title}`
                : `Switch back to static Preview for ${title}`
            }
            className={cn(
              'inline-flex items-center gap-1.5 h-7 px-2.5 rounded font-mono text-xs transition-colors duration-150 cursor-pointer',
              mode === 'interactive'
                ? 'bg-accent text-accent-ink font-medium'
                : 'text-ink-secondary hover:text-ink hover:bg-surface-recessed'
            )}
          >
            <Icon
              icon={
                mode === 'interactive'
                  ? 'lucide:image'
                  : 'lucide:mouse-pointer-click'
              }
              width={13}
              height={13}
              aria-hidden="true"
            />
            <span>{mode === 'interactive' ? 'Preview' : 'Live Preview'}</span>
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} live website in new tab`}
            title="Open live website"
            className="inline-flex items-center justify-center w-7 h-7 rounded text-ink-muted hover:text-ink hover:bg-surface-recessed transition-colors duration-150"
          >
            <Icon
              icon="lucide:arrow-up-right"
              width={14}
              height={14}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Viewport */}
      <div
        ref={viewportRef}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface-recessed"
      >
        {/* MODE 1: Instant Static Preview of Actual Homepage (No Iframe Loaded) */}
        {mode === 'preview' && (
          <Image
            src={previewSrc}
            alt={`${title} homepage preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 680px"
            className="object-cover object-top select-none pointer-events-none"
            priority={priority}
          />
        )}

        {/* MODE 2: On-Demand Interactive Live Website Iframe */}
        {mode === 'interactive' && (
          <div className="relative w-full h-full bg-surface">
            {!isIframeLoaded && !iframeError && (
              <div
                aria-label={`Connecting to live website for ${title}`}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface-recessed text-center p-4"
              >
                <Icon
                  icon="lucide:refresh-cw"
                  width={18}
                  height={18}
                  aria-hidden="true"
                  className="animate-spin text-ink-muted mb-2"
                />
                <p className="font-mono text-xs text-ink-secondary">
                  Connecting to {domain}
                </p>
              </div>
            )}

            {iframeError ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface p-6 text-center space-y-3">
                <Icon
                  icon="lucide:globe"
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className="text-ink-muted"
                />
                <p className="text-sm font-medium text-ink">
                  Embedding restricted or timed out
                </p>
                <p className="text-xs text-ink-muted max-w-xs">
                  This deployment blocked iframe embedding or took too long to
                  respond.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleBackToPreview}
                    className="h-8 px-3 rounded-lg bg-surface-recessed border border-line text-ink font-mono text-xs hover:border-line-strong transition-colors duration-150 cursor-pointer"
                  >
                    Preview
                  </button>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-accent text-accent-ink font-mono text-xs font-medium hover:opacity-90 transition-opacity duration-150"
                  >
                    <span>Open Website</span>
                    <Icon
                      icon="lucide:arrow-up-right"
                      width={12}
                      height={12}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            ) : (
              <iframe
                key={`${url}-${iframeKey}`}
                src={url}
                title={`${title} live interactive website`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                onLoad={() => setIsIframeLoaded(true)}
                onError={() => setIframeError(true)}
                style={
                  isFullWidth
                    ? undefined
                    : {
                        width: `${DESKTOP_WIDTH}px`,
                        height: `${DESKTOP_HEIGHT}px`,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                      }
                }
                className={cn(
                  'border-0 bg-white block',
                  isFullWidth ? 'w-full h-full' : ''
                )}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveWebsitePreview;
