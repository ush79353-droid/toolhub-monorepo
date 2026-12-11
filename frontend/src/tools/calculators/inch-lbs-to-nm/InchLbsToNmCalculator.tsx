'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateInchLbsToNm, formatResultSummary, formatTorque } from './calculation';
import {
  InchLbsToNmForm,
  draftToInput,
  inputToDraft,
  type InchLbsToNmDraft,
} from './InchLbsToNmForm';
import { InchLbsToNmResults } from './InchLbsToNmResults';
import {
  DEFAULT_INCH_LBS_TO_NM_INPUT,
  EMPTY_INCH_LBS_TO_NM_INPUT,
  NEWTON_METERS_PER_INCH_POUND,
  type InchLbsToNmFieldErrors,
  type InchLbsToNmResult,
} from './types';
import { validateInchLbsToNm } from './validation';

function syncDraftFromResult(
  draft: InchLbsToNmDraft,
  result: InchLbsToNmResult
): InchLbsToNmDraft {
  if (draft.source === 'inlbf') {
    return { ...draft, nm: formatTorque(result.nm) };
  }
  return { ...draft, inlbf: formatTorque(result.inlbf) };
}

export function InchLbsToNmConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<InchLbsToNmDraft>(() => {
    const initial = calculateInchLbsToNm(DEFAULT_INCH_LBS_TO_NM_INPUT);
    return {
      source: 'inlbf',
      inlbf: formatTorque(initial.inlbf),
      nm: formatTorque(initial.nm),
      moreOpen: false,
    };
  });
  const [errors, setErrors] = React.useState<InchLbsToNmFieldErrors>({});
  const [result, setResult] = React.useState<InchLbsToNmResult | null>(() =>
    calculateInchLbsToNm(DEFAULT_INCH_LBS_TO_NM_INPUT)
  );

  const evaluate = React.useCallback(
    (next: InchLbsToNmDraft) => {
      if (
        next.inlbf === draft.inlbf &&
        next.nm === draft.nm &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateInchLbsToNm(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateInchLbsToNm(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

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
            1 in·lbf = {NEWTON_METERS_PER_INCH_POUND} N·m
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <InchLbsToNmForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_INCH_LBS_TO_NM_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <InchLbsToNmResults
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