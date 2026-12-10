'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateFeetAndInches, formatResultSummary } from './calculation';
import {
  DEFAULT_DRAFT,
  EMPTY_DRAFT,
  FeetAndInchesForm,
  type FeetAndInchesDraft,
} from './FeetAndInchesForm';
import { FeetAndInchesResults } from './FeetAndInchesResults';
import type { FeetAndInchesFieldErrors, FeetAndInchesResult } from './types';
import { draftScalars } from './validation';

export function FeetAndInchesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<FeetAndInchesDraft>(DEFAULT_DRAFT);
  const [errors, setErrors] = React.useState<FeetAndInchesFieldErrors>({});
  const [result, setResult] = React.useState<FeetAndInchesResult | null>(() => {
    const parsed = draftScalars(
      DEFAULT_DRAFT.operation,
      DEFAULT_DRAFT.firstFeet,
      DEFAULT_DRAFT.firstInches,
      DEFAULT_DRAFT.secondFeet,
      DEFAULT_DRAFT.secondInches,
      DEFAULT_DRAFT.scalar,
      DEFAULT_DRAFT.precision
    );
    return parsed.input ? calculateFeetAndInches(parsed.input) : null;
  });

  const evaluate = React.useCallback(
    (next: FeetAndInchesDraft) => {
      if (
        next.firstFeet === draft.firstFeet &&
        next.firstInches === draft.firstInches &&
        next.secondFeet === draft.secondFeet &&
        next.secondInches === draft.secondInches &&
        next.scalar === draft.scalar &&
        next.operation === draft.operation &&
        next.precision === draft.precision &&
        next.moreOpen !== draft.moreOpen
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftScalars(
        next.operation,
        next.firstFeet,
        next.firstInches,
        next.secondFeet,
        next.secondInches,
        next.scalar,
        next.precision
      );
      setErrors(parsed.errors);
      setDraft(next);
      if (!parsed.isValid || !parsed.input) {
        setResult(null);
        return;
      }
      setResult(calculateFeetAndInches(parsed.input));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const parsedForSummary = draftScalars(
    draft.operation,
    draft.firstFeet,
    draft.firstInches,
    draft.secondFeet,
    draft.secondInches,
    draft.scalar,
    draft.precision
  );

  const summary =
    result && parsedForSummary.input
      ? formatResultSummary(metadata.title, parsedForSummary.input, result, pageUrl, {
          firstFeet: draft.firstFeet,
          firstInches: draft.firstInches,
          secondFeet: draft.secondFeet,
          secondInches: draft.secondInches,
          scalar: draft.scalar,
        })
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
            Add · subtract · multiply · divide · 1 ft = 12 in
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <FeetAndInchesForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(EMPTY_DRAFT);
            setErrors({});
            setResult(null);
          }}
        />
        <FeetAndInchesResults
          result={result}
          invalid={Object.keys(errors).length > 0}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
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