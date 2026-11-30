'use client';

import * as React from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { readRecentTools, type RecentTool } from '@/lib/recent-tools';

export function LastUsedTools() {
  const [tools, setTools] = React.useState<RecentTool[] | null>(null);

  React.useEffect(() => {
    setTools(readRecentTools());
  }, []);

  if (!tools || tools.length === 0) return null;

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-white/90 shadow-[0_1px_2px_rgba(16,47,56,0.04)]">
      <div className="flex items-center gap-3 border-b border-border/70 bg-muted/40 px-4 py-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-primary/10 bg-white text-primary">
          <Clock className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-accent">Recently used calculators</p>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 py-3 brand-scroll">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-border bg-[#F4F8FA] px-4 text-sm font-medium text-foreground transition-[border-color,background-color,color] duration-200 hover:border-primary/40 hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <span className="max-w-[14rem] truncate">{tool.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
