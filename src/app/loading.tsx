export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-screen bg-bg flex items-center justify-center"
    >
      <span className="font-mono text-xs text-ink-muted">Loading</span>
    </div>
  );
}
