'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BidensVaccinePlanForm } from './BidensVaccinePlanForm';
import { formatResultSummary } from './calculation';
import { createDefaultInput } from './types';
import { validateBidensVaccinePlanInput } from './validation';

export function BidensVaccinePlanCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const notice = validateBidensVaccinePlanInput(
    createDefaultInput(),
    metadata.title,
  );
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, notice.result, pageUrl);

  const handleReload = () => {
    if (typeof window !== 'undefined') window.location.reload();
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
            {headerActions}
          </div>
        ) : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <BidensVaccinePlanForm />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}