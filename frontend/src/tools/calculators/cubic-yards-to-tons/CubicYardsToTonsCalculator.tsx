'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateCubicYardsToTons,
  formatMeasure,
  formatResultSummary,
} from './calculation';
import {
  CubicYardsToTonsForm,
  draftToInput,
  inputToDraft,
  type CubicYardsToTonsDraft,
} from './CubicYardsToTonsForm';
import { CubicYardsToTonsResults } from './CubicYardsToTonsResults';
import {
  DEFAULT_CUBIC_YARDS_TO_TONS_INPUT,
  EMPTY_CUBIC_YARDS_TO_TONS_INPUT,
  type CubicYardsToTonsFieldErrors,
  type CubicYardsToTonsResult,
} from './types';
import { validateCubicYardsToTons } from './validation';

function syncDraftFromResult(
  draft: CubicYardsToTonsDraft,
  result: CubicYardsToTonsResult
): CubicYardsToTonsDraft {
  if (draft.source === 'volume') {
    return { ...draft, mass: formatMeasure(result.mass) };
  }
  return { ...draft, volume: formatMeasure(result.volume) };
}

export function CubicYardsToTonsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<CubicYardsToTonsDraft>(() => {
    const initial = calculateCubicYardsToTons(DEFAULT_CUBIC_YARDS_TO_TONS_INPUT);
    return {
      ...inputToDraft(DEFAULT_CUBIC_YARDS_TO_TONS_INPUT),
      volume: formatMeasure(initial.volume),
      mass: formatMeasure(initial.mass),
    };
  });
  const [errors, setErrors] = React.useState<CubicYardsToTonsFieldErrors>({});
  const [result, setResult] = React.useState<CubicYardsToTonsResult | null>(() =>
    calculateCubicYardsToTons(DEFAULT_CUBIC_YARDS_TO_TONS_INPUT)
  );

  const evaluate = React.useCallback(
    (next: CubicYardsToTonsDraft) => {
      const accordionOnly =
        next.volume === draft.volume &&
        next.mass === draft.mass &&
        next.densityValue === draft.densityValue &&
        next.densityUnit === draft.densityUnit &&
        next.volumeUnit === draft.volumeUnit &&
        next.massUnit === draft.massUnit &&
        next.category === draft.category &&
        next.materialId === draft.materialId &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen;

      if (accordionOnly) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateCubicYardsToTons(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateCubicYardsToTons(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(metadata.title, result, pageUrl) : '';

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
            yd³ ↔ tons needs material density
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <CubicYardsToTonsForm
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
            setDraft(inputToDraft(EMPTY_CUBIC_YARDS_TO_TONS_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <CubicYardsToTonsResults
          result={result}
          invalid={Object.keys(errors).length > 0}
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