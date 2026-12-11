'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculatePintToPound,
  formatMeasure,
  formatResultSummary,
} from './calculation';
import {
  draftToInput,
  inputToDraft,
  PintToPoundForm,
  type PintToPoundDraft,
} from './PintToPoundForm';
import { PintToPoundResults } from './PintToPoundResults';
import {
  DEFAULT_PINT_TO_POUND_INPUT,
  EMPTY_PINT_TO_POUND_INPUT,
  type PintToPoundFieldErrors,
  type PintToPoundResult,
} from './types';
import { validatePintToPound } from './validation';

function syncDraftFromResult(
  draft: PintToPoundDraft,
  result: PintToPoundResult
): PintToPoundDraft {
  if (draft.source === 'volume') {
    return { ...draft, mass: formatMeasure(result.mass) };
  }
  return { ...draft, volume: formatMeasure(result.volume) };
}

export function PintToPoundCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<PintToPoundDraft>(() => {
    const initial = calculatePintToPound(DEFAULT_PINT_TO_POUND_INPUT);
    return {
      ...inputToDraft(DEFAULT_PINT_TO_POUND_INPUT),
      volume: formatMeasure(initial.volume),
      mass: formatMeasure(initial.mass),
    };
  });
  const [errors, setErrors] = React.useState<PintToPoundFieldErrors>({});
  const [result, setResult] = React.useState<PintToPoundResult | null>(() =>
    calculatePintToPound(DEFAULT_PINT_TO_POUND_INPUT)
  );

  const evaluate = React.useCallback(
    (next: PintToPoundDraft) => {
      const accordionOnly =
        next.volume === draft.volume &&
        next.mass === draft.mass &&
        next.densityValue === draft.densityValue &&
        next.densityUnit === draft.densityUnit &&
        next.volumeUnit === draft.volumeUnit &&
        next.massUnit === draft.massUnit &&
        next.ingredientId === draft.ingredientId &&
        next.pintStandard === draft.pintStandard &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen;

      if (accordionOnly) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validatePintToPound(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculatePintToPound(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const invalid = Object.keys(errors).length > 0;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    invalid || !result ? '' : formatResultSummary(metadata.title, result, pageUrl);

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
            pt ↔ lb needs ingredient density
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <PintToPoundForm
          draft={draft}
          errors={errors}
          otherVolumeUnits={result?.otherVolumeUnits ?? null}
          otherMassUnits={result?.otherMassUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_PINT_TO_POUND_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <PintToPoundResults result={result} invalid={invalid} />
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