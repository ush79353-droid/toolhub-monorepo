'use client';

import * as React from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SHOW_AFTER_PX = 480;

/**
 * Fixed bottom-right control — appears after the user scrolls down the page.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Button
      type="button"
      size="icon"
      aria-label="Scroll to top"
      className="fixed bottom-5 right-5 z-50 h-11 w-11 rounded-full bg-primary text-primary-foreground shadow-md hover:bg-[hsl(var(--primary-hover))] sm:bottom-6 sm:right-6"
      onClick={() => {
        const reduce =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </Button>
  );
}
