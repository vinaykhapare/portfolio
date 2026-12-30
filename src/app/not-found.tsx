import { Button } from '@/components';
import { Layout } from '@/containers';

const NotFound = () => {
  return (
    <Layout className="flex items-center justify-center py-24">
      <div className="max-w-md w-full ledger-surface p-8 space-y-4">
        <span className="font-mono text-xs text-ink-muted tabular-nums">404</span>
        <h1 className="heading-section">Page not found</h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          The requested route does not exist on this site.
        </p>
        <div className="pt-2">
          <Button type="link" href="/" size="lg" sameTab>
            Return home
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
