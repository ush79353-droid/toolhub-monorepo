'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateNmToInLbs,
  formatResultSummary,
  formatTorque,
} from './calculation';
import {
  NmToInLbsForm,
  draftToInput,
  inputToDraft,
  type NmToInLbsDraft,
} from './NmToInLbsForm';
import { NmToInLbsResults } from './NmToInLbsResults';
import {
  DEFAULT_NM_TO_IN_LBS_INPUT,
  EMPTY_NM_TO_IN_LBS_INPUT,
  NEWTON_METERS_PER_INCH_POUND,
  type NmToInLbsFieldErrors,
  type NmToInLbsResult,
} from './types';
import { validateNmToInLbs } from './validation';

function syncDraftFromResult(
  draft: NmToInLbsDraft,
  result: NmToInLbsResult
): NmToInLbsDraft {
  if (draft.source === 'nm') {
    return { ...draft, inlbf: formatTorque(result.inlbf) };
  }
  return { ...draft, nm: formatTorque(result.nm) };
}

export function NmToInLbsConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<NmToInLbsDraft>(() => {
    const initial = calculateNmToInLbs(DEFAULT_NM_TO_IN_LBS_INPUT);
    return {
      source: 'nm',
      nm: formatTorque(initial.nm),
      inlbf: formatTorque(initial.inlbf),
      moreOpen: false,
    };
  });
  const [errors, setErrors] = React.useState<NmToInLbsFieldErrors>({});
  const [result, setResult] = React.useState<NmToInLbsResult | null>(() =>
    calculateNmToInLbs(DEFAULT_NM_TO_IN_LBS_INPUT)
  );

  const evaluate = React.useCallback(
    (next: NmToInLbsDraft) => {
      if (
        next.nm === draft.nm &&
        next.inlbf === draft.inlbf &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateNmToInLbs(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateNmToInLbs(parsed);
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
    invalid || !result
      ? ''
      : formatResultSummary(metadata.title, result, pageUrl);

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
        <NmToInLbsForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_NM_TO_IN_LBS_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <NmToInLbsResults result={result} invalid={invalid} />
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