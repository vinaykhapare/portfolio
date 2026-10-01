import { Email, Footer, Navbar, Social } from '@/containers';

type Props = {
  children: React.ReactNode;
  className?: string;
};

const Layout = ({ children, className = '' }: Props) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-bg text-text transition-colors duration-300">

      {/* Subtle full-page grain texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0
          opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Top-edge accent line */}
      <div
        aria-hidden
        className="fixed top-0 left-0 right-0 z-50 h-[2px]
          bg-gradient-to-r from-transparent via-accent to-transparent
          opacity-60"
      />

      {/* Navbar sits above everything */}
      <Navbar />

      {/* Page content */}
      <main
        className={`
          relative z-10 flex-1
          mx-auto w-full
          px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20
          max-w-6xl
          ${className}
        `}
      >
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed side decorations — strictly on ultra-wide viewports (2xl) so they never collide with content */}
      <aside aria-label="Social links" className="hidden 2xl:block">
        <Social />
      </aside>

      <aside aria-label="Email link" className="hidden 2xl:block">
        <Email />
      </aside>
    </div>
  );
};

export default Layout;