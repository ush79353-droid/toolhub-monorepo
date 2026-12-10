'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { Covid19VaccineProductionForm } from './Covid19VaccineProductionForm';
import { formatResultSummary } from './calculation';
import { createDefaultInput } from './types';
import { validateCovid19VaccineProductionInput } from './validation';

export function Covid19VaccineProductionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const notice = validateCovid19VaccineProductionInput(
    createDefaultInput(),
    metadata.title,
  );
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, notice.result, pageUrl);

  const handleReset = () => {
    /* archival notice — reload clears ephemeral UI state via actions bar */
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
        <Covid19VaccineProductionForm />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}