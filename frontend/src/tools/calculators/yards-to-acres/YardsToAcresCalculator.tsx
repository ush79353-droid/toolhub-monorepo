'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateYardsToAcres, formatArea, formatResultSummary } from './calculation';
import {
  YardsToAcresForm,
  draftToInput,
  inputToDraft,
  type YardsToAcresDraft,
} from './YardsToAcresForm';
import { YardsToAcresResults } from './YardsToAcresResults';
import {
  DEFAULT_YARDS_TO_ACRES_INPUT,
  EMPTY_YARDS_TO_ACRES_INPUT,
  type YardsToAcresFieldErrors,
  type YardsToAcresResult,
} from './types';
import { validateYardsToAcres } from './validation';

function syncDraftFromResult(
  draft: YardsToAcresDraft,
  result: YardsToAcresResult
): YardsToAcresDraft {
  if (draft.source === 'squareYards') {
    return { ...draft, acres: formatArea(result.acres) };
  }
  return { ...draft, squareYards: formatArea(result.squareYards) };
}

export function YardsToAcresCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<YardsToAcresDraft>(() => {
    const initial = calculateYardsToAcres(DEFAULT_YARDS_TO_ACRES_INPUT);
    return {
      source: 'squareYards',
      squareYards: formatArea(initial.squareYards),
      acres: formatArea(initial.acres),
      moreOpen: false,
    };
  });
  const [errors, setErrors] = React.useState<YardsToAcresFieldErrors>({});
  const [result, setResult] = React.useState<YardsToAcresResult | null>(() =>
    calculateYardsToAcres(DEFAULT_YARDS_TO_ACRES_INPUT)
  );

  const evaluate = React.useCallback(
    (next: YardsToAcresDraft) => {
      if (
        next.squareYards === draft.squareYards &&
        next.acres === draft.acres &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateYardsToAcres(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateYardsToAcres(parsed);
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
            1 acre = 4840 square yards (yd²)
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <YardsToAcresForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_YARDS_TO_ACRES_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <YardsToAcresResults result={result} invalid={Object.keys(errors).length > 0} />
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