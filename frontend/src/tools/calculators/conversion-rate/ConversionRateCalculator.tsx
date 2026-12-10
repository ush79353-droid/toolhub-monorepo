'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  ConversionRateForm,
  emptyDraft,
  type ConversionRateDraft,
} from './ConversionRateForm';
import { ConversionRateResults } from './ConversionRateResults';
import { formatResultSummary } from './calculation';
import type { ConversionRateFieldErrors, ConversionRateResult } from './types';
import { validateConversionRateDraft } from './validation';

export function ConversionRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<ConversionRateDraft>(emptyDraft);
  const [errors, setErrors] = React.useState<ConversionRateFieldErrors>({});
  const [result, setResult] = React.useState<ConversionRateResult | null>(null);
  const [incomplete, setIncomplete] = React.useState(true);

  const evaluate = (next: ConversionRateDraft) => {
    const validation = validateConversionRateDraft(next);
    setDraft(next);
    setErrors(validation.errors);
    setIncomplete(validation.incomplete);
    setResult(validation.isValid ? validation.result : null);
  };

  const resetAll = () => {
    setDraft(emptyDraft());
    setErrors({});
    setResult(null);
    setIncomplete(true);
  };

  const hasFieldErrors = Object.keys(errors).length > 0;
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(
        metadata.title,
        {
          mode: result.mode,
          totalConversions: result.totalConversions,
          totalClicksOrVisits: result.totalClicksOrVisits,
        },
        result,
        pageUrl,
      )
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Conversion rate = conversions ÷ clicks or visits × 100
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <ConversionRateForm
          draft={draft}
          rateDisplay={result?.rateDisplay ?? ''}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={resetAll}
        />
        <ConversionRateResults
          result={result}
          invalid={hasFieldErrors}
          incomplete={incomplete}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}