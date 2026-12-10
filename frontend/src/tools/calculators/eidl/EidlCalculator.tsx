'use client';

import * as React from 'react';
import Link from 'next/link';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary, getEidlProgramStatus } from './calculation';
import { validateEidlInput } from './validation';

export function EidlCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const validation = validateEidlInput();
  const status = validation.isValid ? getEidlProgramStatus() : null;
  const summary = formatResultSummary(metadata.title, status, pageUrl);

  const handleReload = () => {
    if (typeof window !== 'undefined') window.location.reload();
  };

  return (
    <section
      aria-label={`${metadata.title} information panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">{metadata.title}</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Historical COVID-19 relief program overview & active loan alternatives
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-xl border border-border/80 bg-brand-softTeal/25 p-5 text-accent sm:p-6">
          <p className="text-[14px] leading-relaxed text-foreground/90 sm:text-[15px]">
            The U.S. Small Business Administration (SBA) Economic Injury Disaster Loan Emergency
            Advance (EIDL) program was a COVID-19 relief measure that has officially concluded. This
            program is no longer accepting new applications or providing emergency advances.
          </p>

          <p className="mt-4 text-[14px] leading-relaxed text-foreground/90 sm:text-[15px]">
            We would like to draw your attention to our{' '}
            <Link
              href="/tools/loan-calculator"
              className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
            >
              loan calculator
            </Link>
            , which will help you choose the best loan option. It is a versatile tool that helps you
            evaluate loan details using available information or your personal preferences.
          </p>
        </div>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
