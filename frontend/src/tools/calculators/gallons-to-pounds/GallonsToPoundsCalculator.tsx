'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateGallonsToPounds,
  formatMeasure,
  formatResultSummary,
} from './calculation';
import {
  draftToInput,
  inputToDraft,
  GallonsToPoundsForm,
  type GallonsToPoundsDraft,
} from './GallonsToPoundsForm';
import { GallonsToPoundsResults } from './GallonsToPoundsResults';
import {
  DEFAULT_GALLONS_TO_POUNDS_INPUT,
  EMPTY_GALLONS_TO_POUNDS_INPUT,
  type GallonsToPoundsFieldErrors,
  type GallonsToPoundsResult,
} from './types';
import { validateGallonsToPounds } from './validation';

function syncDraftFromResult(
  draft: GallonsToPoundsDraft,
  result: GallonsToPoundsResult
): GallonsToPoundsDraft {
  if (draft.source === 'volume') {
    return { ...draft, mass: formatMeasure(result.mass) };
  }
  return { ...draft, volume: formatMeasure(result.volume) };
}

export function GallonsToPoundsConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<GallonsToPoundsDraft>(() => {
    const initial = calculateGallonsToPounds(DEFAULT_GALLONS_TO_POUNDS_INPUT);
    return {
      ...inputToDraft(DEFAULT_GALLONS_TO_POUNDS_INPUT, { showDensity: false }),
      volume: formatMeasure(initial.volume),
      mass: formatMeasure(initial.mass),
    };
  });
  const [errors, setErrors] = React.useState<GallonsToPoundsFieldErrors>({});
  const [result, setResult] = React.useState<GallonsToPoundsResult | null>(() =>
    calculateGallonsToPounds(DEFAULT_GALLONS_TO_POUNDS_INPUT)
  );

  const evaluate = React.useCallback(
    (next: GallonsToPoundsDraft) => {
      const uiOnly =
        next.volume === draft.volume &&
        next.mass === draft.mass &&
        next.densityValue === draft.densityValue &&
        next.densityUnit === draft.densityUnit &&
        next.volumeUnit === draft.volumeUnit &&
        next.massUnit === draft.massUnit &&
        next.liquidId === draft.liquidId &&
        next.gallonStandard === draft.gallonStandard &&
        next.source === draft.source &&
        (next.moreOpen !== draft.moreOpen || next.showDensity !== draft.showDensity);

      if (uiOnly) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateGallonsToPounds(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateGallonsToPounds(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, result, pageUrl);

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
            gal ↔ lb needs liquid density
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <GallonsToPoundsForm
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
            setDraft(inputToDraft(EMPTY_GALLONS_TO_POUNDS_INPUT, { showDensity: false }));
            setErrors({});
            setResult(null);
          }}
        />
        <GallonsToPoundsResults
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