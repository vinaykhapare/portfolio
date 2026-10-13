'use client';

import { cn } from '@/lib/utils/helper';

import { Icon } from '@iconify/react';
import Image from 'next/image';
import { useCallback, useEffect, useId, useMemo, useState } from 'react';

interface LiveWebsitePreviewProps {
  url: string;
  fallbackImg: string;
  title: string;
  priority?: boolean;
  className?: string;
}

type Provider = 'microlink' | 'mshots' | 'thum' | 'fallback';

const PROVIDER_ORDER: Provider[] = ['microlink', 'mshots', 'thum', 'fallback'];

const cleanHostname = (rawUrl: string): string => {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
};

/**
 * Builds the screenshot URL for a given provider and URL.
 * Includes an auto-rotating cache bucket (every 6h) plus an optional manual cache-buster
 * so the preview stays up-to-date with production changes automatically.
 */
const buildScreenshotUrl = (
  targetUrl: string,
  provider: Provider,
  cacheBust: number
): string | null => {
  if (provider === 'fallback') return null;

  const trimmed = targetUrl.trim();
  const encoded = encodeURIComponent(trimmed);
  // Auto-bucket refreshes every 6 hours to capture new deployments without stale caching
  const autoBucket = Math.floor(Date.now() / (1000 * 60 * 60 * 6));
  const cb = cacheBust ? `&_cb=${cacheBust}` : `&_cb=${autoBucket}`;

  switch (provider) {
    case 'microlink':
      // High-resolution headless Chrome render with standard desktop viewport
      return `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800${cb}`;
    case 'mshots':
      // Global high-speed WordPress mShots CDN
      return `https://s0.wp.com/mshots/v1/${encoded}?w=1280${cb}`;
    case 'thum':
      // Real-time Thum.io capture
      return `https://image.thum.io/get/width/1280/crop/800/noanimate/${trimmed}`;
    default:
      return null;
  }
};

export const LiveWebsitePreview = ({
  url,
  fallbackImg,
  title,
  priority = false,
  className,
}: LiveWebsitePreviewProps) => {
  const [providerIndex, setProviderIndex] = useState<number>(0);
  const [cacheBust, setCacheBust] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [mode, setMode] = useState<'screenshot' | 'interactive'>('screenshot');
  const [isIframeLoaded, setIsIframeLoaded] = useState<boolean>(false);
  const [iframeError, setIframeError] = useState<boolean>(false);
  const [lastRefreshedTime, setLastRefreshedTime] = useState<string>('Live');

  const instanceId = useId();
  const domain = useMemo(() => cleanHostname(url), [url]);
  const currentProvider = PROVIDER_ORDER[providerIndex] || 'fallback';
  const isUsingFallback = currentProvider === 'fallback';

  const screenshotSrc = useMemo(() => {
    return buildScreenshotUrl(url, currentProvider, cacheBust);
  }, [url, currentProvider, cacheBust]);

  // Handle fallback cascade when an image fails to load
  const handleImageError = useCallback(() => {
    setProviderIndex((prev) => {
      const next = prev + 1;
      return next < PROVIDER_ORDER.length ? next : PROVIDER_ORDER.length - 1;
    });
    setIsLoading(false);
    setIsRefreshing(false);
  }, []);

  const handleImageLoad = useCallback(() => {
    setIsLoading(false);
    setIsRefreshing(false);
    setLastRefreshedTime(
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    );
  }, []);

  // Force re-fetch the screenshot from live URL with a fresh cache-busting timestamp
  const handleRefresh = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsRefreshing(true);
    setIsLoading(true);
    setProviderIndex(0); // Retry primary live screenshot provider
    setCacheBust(Date.now());
    setIframeError(false);
    setIsIframeLoaded(false);
  }, []);

  const toggleInteractiveMode = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMode((prev) => (prev === 'screenshot' ? 'interactive' : 'screenshot'));
  }, []);

  // Reset when URL changes
  useEffect(() => {
    setProviderIndex(0);
    setIsLoading(true);
    setIsRefreshing(false);
    setIframeError(false);
  }, [url]);

  return (
    <div
      className={cn(
        'group/preview relative rounded-2xl overflow-hidden',
        'bg-slate-100/90 dark:bg-slate-950',
        'border border-slate-200/90 dark:border-white/[0.08]',
        'shadow-lg shadow-slate-200/40 dark:shadow-slate-950/70',
        'transition-all duration-300 hover:border-accent/40 hover:shadow-xl',
        className
      )}
    >
      {/* ── Realistic Browser Chrome Titlebar ─────────────────────────── */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-200/80 dark:bg-white/[0.04] border-b border-slate-200/70 dark:border-white/[0.06] select-none">
        {/* macOS Window Dots */}
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] border border-[#e0443e]/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e] border border-[#d8a123]/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840] border border-[#1fa833]/50" />
        </div>

        {/* Address Bar & Live Status */}
        <div className="flex-1 flex items-center justify-center max-w-sm sm:max-w-md mx-auto">
          <div className="w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-black/50 border border-slate-200/70 dark:border-white/[0.07] shadow-inner text-xs">
            {/* SSL Lock & Live Host */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${domain} in new tab`}
              className="flex items-center gap-1.5 min-w-0 font-mono text-[11px] text-slate-600 dark:text-slate-300 hover:text-accent dark:hover:text-accent transition-colors truncate"
            >
              <Icon
                icon="solar:lock-bold"
                width={12}
                height={12}
                className="text-emerald-500 shrink-0"
              />
              <span className="truncate">{domain}</span>
            </a>

            {/* Live Status Indicator & Refresh Action */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Pulsing Live Dot */}
              <span
                className={cn(
                  'inline-flex items-center gap-1 font-mono text-[10px] px-1.5 py-0.5 rounded-md font-medium',
                  isUsingFallback
                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                )}
                title={
                  isUsingFallback
                    ? 'Showing verified snapshot fallback'
                    : `Live preview synced (${lastRefreshedTime})`
                }
              >
                <span
                  className={cn(
                    'w-1.5 h-1.5 rounded-full',
                    isUsingFallback
                      ? 'bg-amber-500'
                      : 'bg-emerald-500 animate-pulse'
                  )}
                />
                <span className="hidden sm:inline">
                  {isUsingFallback ? 'Fallback' : 'Live'}
                </span>
              </span>

              {/* Force Refresh Button */}
              <button
                type="button"
                onClick={handleRefresh}
                disabled={isRefreshing}
                aria-label={`Refresh live screenshot for ${title}`}
                title="Fetch latest deployed website preview"
                className={cn(
                  'p-1 rounded-md text-slate-400 hover:text-accent hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors',
                  isRefreshing && 'cursor-not-allowed opacity-70'
                )}
              >
                <Icon
                  icon="solar:restart-bold"
                  width={13}
                  height={13}
                  className={cn(
                    'transition-transform duration-500',
                    (isRefreshing || isLoading) && 'animate-spin text-accent'
                  )}
                />
              </button>
            </div>
          </div>
        </div>

        {/* View Mode Switcher (Interactive Sandbox vs Screenshot) & Direct Link */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={toggleInteractiveMode}
            aria-label={
              mode === 'screenshot'
                ? `Switch to interactive sandbox for ${title}`
                : `Switch to live screenshot for ${title}`
            }
            title={
              mode === 'screenshot'
                ? 'Try Interactive Sandbox'
                : 'Back to Live Screenshot'
            }
            className={cn(
              'px-2 py-1 rounded-lg font-mono text-[10px] font-medium transition-all duration-200 inline-flex items-center gap-1',
              mode === 'interactive'
                ? 'bg-accent text-slate-950 font-semibold shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-accent hover:bg-slate-200/80 dark:hover:bg-white/[0.08]'
            )}
          >
            <Icon
              icon={
                mode === 'interactive' ? 'solar:eye-bold' : 'solar:cursor-bold'
              }
              width={12}
              height={12}
            />
            <span className="hidden md:inline">
              {mode === 'interactive' ? 'Static View' : 'Interact'}
            </span>
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} live website in new tab`}
            title="Open in new tab"
            className="p-1 rounded-lg text-slate-400 hover:text-accent hover:bg-slate-200/80 dark:hover:bg-white/[0.08] transition-colors"
          >
            <Icon icon="solar:arrow-right-up-linear" width={14} height={14} />
          </a>
        </div>
      </div>

      {/* ── Main Preview Viewport (Aspect Ratio 16/10) ───────────────── */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 dark:bg-[#070a12]">
        {/* Shimmer Loading Skeleton */}
        {isLoading && mode === 'screenshot' && (
          <div
            aria-label="Loading live preview"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-sm"
          >
            {/* Ambient Shimmer Bar */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="w-full h-full bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full animate-[shimmer_1.8s_infinite]" />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3 p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent shadow-lg shadow-accent/10">
                <Icon
                  icon="solar:restart-bold"
                  width={22}
                  height={22}
                  className="animate-spin"
                />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-slate-200">
                  Fetching Live Preview...
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  {domain} • Capturing deployed appearance
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 1: Live Screenshot View ────────────────────────────── */}
        {mode === 'screenshot' && (
          <>
            {isUsingFallback ? (
              /* Fallback Static Image (when all live screenshot providers fail or offline) */
              <Image
                src={fallbackImg}
                alt={`${title} interface preview (fallback snapshot)`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                className={cn(
                  'object-cover object-top transition-all duration-700 ease-out group-hover/preview:scale-[1.02]',
                  isLoading ? 'opacity-0' : 'opacity-100'
                )}
                priority={priority}
                onLoadingComplete={handleImageLoad}
              />
            ) : (
              /* Live Dynamic Screenshot from Live URL */
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={`${screenshotSrc}-${instanceId}`}
                src={screenshotSrc || fallbackImg}
                alt={`${title} live deployed website preview from ${domain}`}
                className={cn(
                  'w-full h-full object-cover object-top transition-all duration-700 ease-out group-hover/preview:scale-[1.02]',
                  isLoading ? 'opacity-0' : 'opacity-100'
                )}
                onLoad={handleImageLoad}
                onError={handleImageError}
                loading={priority ? 'eager' : 'lazy'}
              />
            )}

            {/* Clickable Hover Overlay to Visit Live Site */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${title}`}
              className="absolute inset-0 z-10 bg-slate-950/0 group-hover/preview:bg-slate-950/30 transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              <div className="opacity-0 translate-y-2 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 transition-all duration-300 flex items-center gap-2">
                <span className="px-4 py-2 rounded-xl bg-slate-900/95 text-white font-mono text-xs font-semibold backdrop-blur-md border border-white/20 shadow-2xl inline-flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-transform">
                  <span>Visit Live Site</span>
                  <Icon
                    icon="solar:arrow-right-up-linear"
                    width={14}
                    height={14}
                  />
                </span>
                <button
                  type="button"
                  onClick={toggleInteractiveMode}
                  className="px-3 py-2 rounded-xl bg-accent text-slate-950 font-mono text-xs font-bold backdrop-blur-md border border-accent/40 shadow-2xl inline-flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-transform"
                >
                  <Icon icon="solar:cursor-bold" width={13} height={13} />
                  <span>Interact</span>
                </button>
              </div>
            </a>
          </>
        )}

        {/* ── MODE 2: Live Interactive Sandbox (Embedded Live Iframe) ─── */}
        {mode === 'interactive' && (
          <div className="relative w-full h-full bg-slate-950">
            {!isIframeLoaded && !iframeError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950/90 text-center p-4">
                <Icon
                  icon="solar:restart-bold"
                  width={24}
                  height={24}
                  className="animate-spin text-accent mb-2"
                />
                <p className="font-mono text-xs text-slate-200">
                  Loading interactive sandbox...
                </p>
                <p className="font-mono text-[10px] text-slate-400 mt-1">
                  Connecting to {domain}
                </p>
              </div>
            )}

            {iframeError ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950 p-6 text-center space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
                  <Icon
                    icon="solar:info-circle-linear"
                    width={22}
                    height={22}
                  />
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  Interactive frame restricted by provider
                </p>
                <p className="text-xs text-slate-400 max-w-xs">
                  This deployment prohibits embedding. You can still view the
                  live screenshot or visit the live site.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setMode('screenshot')}
                    className="px-3.5 py-1.5 rounded-lg bg-white/10 text-white font-mono text-xs font-medium hover:bg-white/20 transition-colors"
                  >
                    Back to Screenshot
                  </button>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-accent text-slate-950 font-mono text-xs font-semibold hover:bg-accent/90 transition-colors inline-flex items-center gap-1"
                  >
                    <span>Open Website</span>
                    <Icon
                      icon="solar:arrow-right-up-linear"
                      width={12}
                      height={12}
                    />
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full overflow-hidden">
                {/* Scaled Desktop Frame for natural rendering */}
                <iframe
                  src={url}
                  title={`${title} live interactive preview`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  onLoad={() => setIsIframeLoaded(true)}
                  onError={() => setIframeError(true)}
                  className="w-full h-full border-0 bg-white"
                />

                {/* Floating Interactive Controls Banner */}
                <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 z-20">
                  <span className="pointer-events-auto px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90 shadow-lg inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    Interactive Sandbox Enabled
                  </span>
                  <button
                    type="button"
                    onClick={() => setMode('screenshot')}
                    className="pointer-events-auto px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white font-medium shadow-lg transition-colors inline-flex items-center gap-1"
                  >
                    <span>Exit Sandbox</span>
                    <Icon icon="solar:eye-bold" width={11} height={11} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Bottom Ambient Metadata Pill (Visible in Screenshot Mode) ─── */}
        {mode === 'screenshot' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5"
          >
            <span className="px-2 py-0.5 rounded-md bg-black/60 dark:bg-black/75 backdrop-blur-md border border-white/10 font-mono text-[9px] text-white/80 shadow-md inline-flex items-center gap-1">
              <span
                className={cn(
                  'w-1.5 h-1.5 rounded-full',
                  isUsingFallback ? 'bg-amber-400' : 'bg-emerald-400'
                )}
              />
              <span>
                {isUsingFallback
                  ? 'Snapshot Fallback'
                  : `Live Preview • ${domain}`}
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveWebsitePreview;
