import { Footer, Navbar } from '@/containers';

type Props = {
  children: React.ReactNode;
  className?: string;
};

const Layout = ({ children, className = '' }: Props) => {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink-secondary">
      <Navbar />

      <main
        className={`flex-1 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12 ${className}`}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
