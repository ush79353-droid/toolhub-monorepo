import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NotFoundContent } from '@/components/layout/NotFoundContent';

/**
 * Global unmatched URL 404 (outside `(website)` layouts).
 * Includes Header/Footer because root `layout.tsx` has none.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased selection:bg-secondary selection:text-foreground">
      <Header />
      <main className="flex flex-1 flex-col">
        <NotFoundContent />
      </main>
      <Footer />
    </div>
  );
}
