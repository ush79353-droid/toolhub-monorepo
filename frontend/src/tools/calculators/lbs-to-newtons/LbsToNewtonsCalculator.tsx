'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateLbsToNewtons, formatForce, formatResultSummary } from './calculation';
import {
  LbsToNewtonsForm,
  draftToInput,
  inputToDraft,
  type LbsToNewtonsDraft,
} from './LbsToNewtonsForm';
import { LbsToNewtonsResults } from './LbsToNewtonsResults';
import {
  DEFAULT_LBS_TO_NEWTONS_INPUT,
  EMPTY_LBS_TO_NEWTONS_INPUT,
  NEWTONS_PER_POUND_FORCE,
  type LbsToNewtonsFieldErrors,
  type LbsToNewtonsResult,
} from './types';
import { validateLbsToNewtons } from './validation';

function syncDraftFromResult(
  draft: LbsToNewtonsDraft,
  result: LbsToNewtonsResult
): LbsToNewtonsDraft {
  if (draft.source === 'lbf') {
    return { ...draft, newtons: formatForce(result.newtons) };
  }
  return { ...draft, lbf: formatForce(result.lbf) };
}

export function LbsToNewtonsConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<LbsToNewtonsDraft>(() => {
    const initial = calculateLbsToNewtons(DEFAULT_LBS_TO_NEWTONS_INPUT);
    return {
      source: 'lbf',
      lbf: formatForce(initial.lbf),
      newtons: formatForce(initial.newtons),
    };
  });
  const [errors, setErrors] = React.useState<LbsToNewtonsFieldErrors>({});
  const [result, setResult] = React.useState<LbsToNewtonsResult | null>(() =>
    calculateLbsToNewtons(DEFAULT_LBS_TO_NEWTONS_INPUT)
  );

  const evaluate = React.useCallback((next: LbsToNewtonsDraft) => {
    const parsed = draftToInput(next);
    const validation = validateLbsToNewtons(parsed);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setResult(null);
      setDraft(next);
      return;
    }
    const nextResult = calculateLbsToNewtons(parsed);
    setResult(nextResult);
    setDraft(syncDraftFromResult(next, nextResult));
  }, []);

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
            1 lbf = {formatForce(NEWTONS_PER_POUND_FORCE)} N
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <LbsToNewtonsForm
          draft={draft}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_LBS_TO_NEWTONS_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <LbsToNewtonsResults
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