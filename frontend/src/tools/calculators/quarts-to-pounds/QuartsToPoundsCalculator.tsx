'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateQuartsToPounds,
  formatMeasure,
  formatResultSummary,
} from './calculation';
import {
  draftToInput,
  inputToDraft,
  QuartsToPoundsForm,
  type QuartsToPoundsDraft,
} from './QuartsToPoundsForm';
import { QuartsToPoundsResults } from './QuartsToPoundsResults';
import {
  DEFAULT_QUARTS_TO_POUNDS_INPUT,
  EMPTY_QUARTS_TO_POUNDS_INPUT,
  type QuartsToPoundsFieldErrors,
  type QuartsToPoundsResult,
} from './types';
import { validateQuartsToPounds } from './validation';

function syncDraftFromResult(
  draft: QuartsToPoundsDraft,
  result: QuartsToPoundsResult
): QuartsToPoundsDraft {
  if (draft.source === 'volume') {
    return { ...draft, mass: formatMeasure(result.mass) };
  }
  return { ...draft, volume: formatMeasure(result.volume) };
}

export function QuartsToPoundsConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<QuartsToPoundsDraft>(() => {
    const initial = calculateQuartsToPounds(DEFAULT_QUARTS_TO_POUNDS_INPUT);
    return {
      ...inputToDraft(DEFAULT_QUARTS_TO_POUNDS_INPUT, { showDensity: false }),
      volume: formatMeasure(initial.volume),
      mass: formatMeasure(initial.mass),
    };
  });
  const [errors, setErrors] = React.useState<QuartsToPoundsFieldErrors>({});
  const [result, setResult] = React.useState<QuartsToPoundsResult | null>(() =>
    calculateQuartsToPounds(DEFAULT_QUARTS_TO_POUNDS_INPUT)
  );

  const evaluate = React.useCallback(
    (next: QuartsToPoundsDraft) => {
      const uiOnly =
        next.volume === draft.volume &&
        next.mass === draft.mass &&
        next.densityValue === draft.densityValue &&
        next.densityUnit === draft.densityUnit &&
        next.volumeUnit === draft.volumeUnit &&
        next.massUnit === draft.massUnit &&
        next.ingredientId === draft.ingredientId &&
        next.quartStandard === draft.quartStandard &&
        next.source === draft.source &&
        (next.moreOpen !== draft.moreOpen || next.showDensity !== draft.showDensity);

      if (uiOnly) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateQuartsToPounds(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateQuartsToPounds(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, draftToInput(draft), result, pageUrl);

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
            qt ↔ lb needs ingredient density
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <QuartsToPoundsForm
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
            setDraft(inputToDraft(EMPTY_QUARTS_TO_POUNDS_INPUT, { showDensity: false }));
            setErrors({});
            setResult(null);
          }}
        />
        <QuartsToPoundsResults result={result} invalid={Object.keys(errors).length > 0} />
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