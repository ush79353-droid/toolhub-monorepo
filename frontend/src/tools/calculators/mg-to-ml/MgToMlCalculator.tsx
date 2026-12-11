'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateMgToMl, formatMeasure, formatResultSummary } from './calculation';
import {
  MgToMlForm,
  draftToInput,
  inputToDraft,
  type MgToMlDraft,
} from './MgToMlForm';
import { MgToMlResults } from './MgToMlResults';
import {
  DEFAULT_MG_TO_ML_INPUT,
  EMPTY_MG_TO_ML_INPUT,
  type MgToMlFieldErrors,
  type MgToMlInput,
  type MgToMlResult,
} from './types';
import { validateMgToMl } from './validation';

function syncDraftFromResult(draft: MgToMlDraft, result: MgToMlResult): MgToMlDraft {
  if (draft.source === 'mass') {
    return { ...draft, volumeMl: formatMeasure(result.volumeMl) };
  }
  return { ...draft, massMg: formatMeasure(result.massMg) };
}

export function MgToMlCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<MgToMlDraft>(() => {
    const initial = calculateMgToMl(DEFAULT_MG_TO_ML_INPUT);
    return {
      ...inputToDraft(DEFAULT_MG_TO_ML_INPUT),
      massMg: formatMeasure(initial.massMg),
      volumeMl: formatMeasure(initial.volumeMl),
    };
  });
  const [errors, setErrors] = React.useState<MgToMlFieldErrors>({});
  const [lastInput, setLastInput] = React.useState<MgToMlInput>(DEFAULT_MG_TO_ML_INPUT);
  const [result, setResult] = React.useState<MgToMlResult | null>(() =>
    calculateMgToMl(DEFAULT_MG_TO_ML_INPUT)
  );

  const evaluate = React.useCallback(
    (next: MgToMlDraft) => {
      const accordionOnly =
        next.massMg === draft.massMg &&
        next.volumeMl === draft.volumeMl &&
        next.mode === draft.mode &&
        next.source === draft.source &&
        next.substance === draft.substance &&
        next.densityValue === draft.densityValue &&
        next.densityUnit === draft.densityUnit &&
        next.concentrationFormat === draft.concentrationFormat &&
        next.concentrationMgPerMl === draft.concentrationMgPerMl &&
        next.labelMassMg === draft.labelMassMg &&
        next.labelVolumeMl === draft.labelVolumeMl &&
        next.moreOpen !== draft.moreOpen;

      if (accordionOnly) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateMgToMl(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateMgToMl(parsed);
      setLastInput(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, lastInput, result, pageUrl);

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
            mg ↔ mL needs density or concentration
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <MgToMlForm
          draft={draft}
          errors={errors}
          otherMassUnits={result?.otherMassUnits ?? null}
          otherVolumeUnits={result?.otherVolumeUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_MG_TO_ML_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <MgToMlResults result={result} invalid={Object.keys(errors).length > 0} />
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