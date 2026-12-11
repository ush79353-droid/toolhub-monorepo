'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateTorrToAtm, formatPressure, formatResultSummary } from './calculation';
import {
  TorrToAtmForm,
  draftToInput,
  inputToDraft,
  type TorrToAtmDraft,
} from './TorrToAtmForm';
import { TorrToAtmResults } from './TorrToAtmResults';
import {
  DEFAULT_TORR_TO_ATM_INPUT,
  EMPTY_TORR_TO_ATM_INPUT,
  TORR_PER_ATMOSPHERE,
  type TorrToAtmFieldErrors,
  type TorrToAtmResult,
} from './types';
import { validateTorrToAtm } from './validation';

function syncDraftFromResult(
  draft: TorrToAtmDraft,
  result: TorrToAtmResult
): TorrToAtmDraft {
  if (draft.source === 'Torr') {
    return { ...draft, atm: formatPressure(result.atm) };
  }
  return { ...draft, torr: formatPressure(result.torr) };
}

function defaultDraft(): TorrToAtmDraft {
  const initial = calculateTorrToAtm(DEFAULT_TORR_TO_ATM_INPUT);
  return syncDraftFromResult(inputToDraft(DEFAULT_TORR_TO_ATM_INPUT), initial);
}

export function TorrToAtmConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<TorrToAtmDraft>(defaultDraft);
  const [errors, setErrors] = React.useState<TorrToAtmFieldErrors>({});
  const [result, setResult] = React.useState<TorrToAtmResult | null>(() =>
    calculateTorrToAtm(DEFAULT_TORR_TO_ATM_INPUT)
  );

  const evaluate = React.useCallback(
    (next: TorrToAtmDraft) => {
      if (
        next.torr === draft.torr &&
        next.atm === draft.atm &&
        next.source === draft.source &&
        (next.primaryOpen !== draft.primaryOpen || next.moreOpen !== draft.moreOpen)
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateTorrToAtm(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateTorrToAtm(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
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
            1 atm = {TORR_PER_ATMOSPHERE} Torr
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <TorrToAtmForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={() => {
            const next = defaultDraft();
            setDraft(next);
            setErrors({});
            setResult(calculateTorrToAtm(DEFAULT_TORR_TO_ATM_INPUT));
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_TORR_TO_ATM_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <TorrToAtmResults result={result} invalid={Object.keys(errors).length > 0} />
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