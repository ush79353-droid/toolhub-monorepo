'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { buildAbsencePercentageResult, formatResultSummary } from './calculation';
import {
  AbsencePercentageForm,
  emptyDraft,
  type AbsencePercentageDraft,
} from './AbsencePercentageForm';
import { AbsencePercentageResults } from './AbsencePercentageResults';
import type { AbsencePercentageFieldErrors, AbsencePercentageResult } from './types';
import { validateAbsencePercentageDraft } from './validation';

export function AbsencePercentageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<AbsencePercentageDraft>(emptyDraft);
  const [errors, setErrors] = React.useState<AbsencePercentageFieldErrors>({});
  const [result, setResult] = React.useState<AbsencePercentageResult | null>(null);
  const [incomplete, setIncomplete] = React.useState(true);

  const resetCalculator = React.useCallback(() => {
    setDraft(emptyDraft());
    setErrors({});
    setResult(null);
    setIncomplete(true);
  }, []);

  const evaluate = React.useCallback((next: AbsencePercentageDraft) => {
    const validation = validateAbsencePercentageDraft(next);
    setDraft(next);
    setErrors(validation.errors);
    setIncomplete(validation.incomplete);

    if (!validation.isValid || !validation.input) {
      setResult(null);
      return;
    }

    const nextResult = buildAbsencePercentageResult(validation.input);
    setResult(nextResult);
  }, []);

  const rateDisplay = result?.rateDisplay.replace(/%$/, '') ?? '';
  const hasFieldErrors = Object.keys(errors).length > 0;

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result ? formatResultSummary(metadata.title, result, pageUrl) : '';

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
            Absenteeism rate = days absent ÷ (employees × workdays) × 100
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <AbsencePercentageForm
          draft={draft}
          rateDisplay={rateDisplay}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={resetCalculator}
          onReset={resetCalculator}
        />
        <AbsencePercentageResults
          result={result}
          invalid={hasFieldErrors}
          incomplete={incomplete}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={resetCalculator}
          onClear={resetCalculator}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}