'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, Share2, Sparkles } from 'lucide-react';
import { Container } from './Container';
import { HeaderSearch } from './HeaderSearch';

function ShareButton() {
  const [copied, setCopied] = React.useState(false);

  async function sharePage() {
    const url = window.location.href;
    const title = document.title || 'Omega Calculators';
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void sharePage()}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-white text-foreground shadow-sm transition-[border-color,background-color,color] duration-200 hover:border-primary/30 hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:h-10 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-sm sm:font-medium"
    >
      {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
      <span className="sr-only sm:hidden">{copied ? 'Copied' : 'Share'}</span>
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-white/95 shadow-[0_1px_0_rgba(16,47,56,0.03)] backdrop-blur-md">
      <Container className="relative flex h-16 items-center gap-2 sm:h-[4.25rem] sm:gap-3">
        <Link href="/" className="group relative z-10 flex min-w-0 shrink items-center">
          <img
            src="/images/logo/horizontal-logo.png"
            alt="Omega Calculators"
            className="h-7 w-auto max-w-[11.5rem] object-contain object-left transition-transform duration-200 group-hover:scale-[1.01] sm:h-9 sm:max-w-none md:h-10"
          />
        </Link>

        {isHome ? null : (
          <div className="pointer-events-none absolute inset-x-0 hidden justify-center md:flex">
            <HeaderSearch
              inputId="header-tool-search-desktop"
              className="pointer-events-auto w-[min(36rem,calc(100%-26rem))]"
            />
          </div>
        )}

        <div className="relative z-10 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <ShareButton />
          <Link
            href="/tools"
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-2.5 text-sm font-semibold text-white shadow-sm transition-[background-color,transform] duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:h-10 sm:gap-2 sm:px-4"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span className="sm:hidden">Explore</span>
            <span className="hidden sm:inline">Explore Tools</span>
          </Link>
        </div>
      </Container>

      {isHome ? null : (
        <Container className="pb-3 md:hidden">
          <HeaderSearch inputId="header-tool-search-mobile" />
        </Container>
      )}
    </header>
  );
}
