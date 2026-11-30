import * as React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NavigationProgress } from '@/components/layout/NavigationProgress';
import { ScrollToTopButton } from '@/components/layout/ScrollToTopButton';

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background font-sans text-foreground antialiased selection:bg-secondary selection:text-foreground">
      <React.Suspense fallback={null}>
        <NavigationProgress />
      </React.Suspense>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
