'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TenureForm } from './TenureForm';
import { TenureResults } from './TenureResults';
import {
  emptyTenureDraft,
  type TenureDraft,
  type TenureFieldErrors,
  type TenureResult,
} from './types';
import { validateTenureDraft } from './validation';

export function TenureCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<TenureDraft>(emptyTenureDraft);
  const [errors, setErrors] = React.useState<TenureFieldErrors>({});
  const [result, setResult] = React.useState<TenureResult>({
    average: null,
    specific: null,
  });

  const evaluate = (next: TenureDraft) => {
    const validation = validateTenureDraft(next);
    setDraft(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const resetAll = () => {
    setDraft(emptyTenureDraft());
    setErrors({});
    setResult({ average: null, specific: null });
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, draft, result, pageUrl);
  const hasFieldErrors = Object.keys(errors).length > 0;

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
            Average tenure = combined service ÷ employees; specific tenure = end − start
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <TenureForm
          draft={draft}
          averageDisplay={result.average?.display ?? ''}
          specificDisplay={result.specific?.display ?? ''}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={resetAll}
        />
        <TenureResults result={result} hasErrors={hasFieldErrors} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={resetAll}
          onClear={resetAll}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}