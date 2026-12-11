'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateSquareKilometersToAcres,
  formatArea,
  formatResultSummary,
} from './calculation';
import {
  SquareKilometersToAcresForm,
  draftToInput,
  inputToDraft,
  type SquareKilometersToAcresDraft,
} from './SquareKilometersToAcresForm';
import { SquareKilometersToAcresResults } from './SquareKilometersToAcresResults';
import {
  DEFAULT_SQUARE_KILOMETERS_TO_ACRES_INPUT,
  EMPTY_SQUARE_KILOMETERS_TO_ACRES_INPUT,
  type SquareKilometersToAcresFieldErrors,
  type SquareKilometersToAcresResult,
} from './types';
import { validateSquareKilometersToAcres } from './validation';

function syncDraftFromResult(
  draft: SquareKilometersToAcresDraft,
  result: SquareKilometersToAcresResult
): SquareKilometersToAcresDraft {
  if (draft.source === 'squareKilometers') {
    return { ...draft, acres: formatArea(result.acres) };
  }
  return { ...draft, squareKilometers: formatArea(result.squareKilometers) };
}

export function SquareKilometersToAcresConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<SquareKilometersToAcresDraft>(() => {
    const initial = calculateSquareKilometersToAcres(DEFAULT_SQUARE_KILOMETERS_TO_ACRES_INPUT);
    return {
      source: 'squareKilometers',
      squareKilometers: formatArea(initial.squareKilometers),
      acres: formatArea(initial.acres),
      moreOpen: false,
    };
  });
  const [errors, setErrors] = React.useState<SquareKilometersToAcresFieldErrors>({});
  const [result, setResult] = React.useState<SquareKilometersToAcresResult | null>(() =>
    calculateSquareKilometersToAcres(DEFAULT_SQUARE_KILOMETERS_TO_ACRES_INPUT)
  );

  const evaluate = React.useCallback(
    (next: SquareKilometersToAcresDraft) => {
      if (
        next.squareKilometers === draft.squareKilometers &&
        next.acres === draft.acres &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateSquareKilometersToAcres(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateSquareKilometersToAcres(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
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
            1 km² ≈ 247.105381467 acres
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <SquareKilometersToAcresForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_SQUARE_KILOMETERS_TO_ACRES_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <SquareKilometersToAcresResults
          result={result}
          invalid={Object.keys(errors).length > 0}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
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