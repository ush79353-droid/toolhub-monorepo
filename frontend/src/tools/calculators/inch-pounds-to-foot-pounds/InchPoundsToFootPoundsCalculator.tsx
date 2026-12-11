'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateInchPoundsToFootPounds, formatResultSummary, formatTorque } from './calculation';
import {
  InchPoundsToFootPoundsForm,
  draftToInput,
  inputToDraft,
  type InchPoundsToFootPoundsDraft,
} from './InchPoundsToFootPoundsForm';
import { InchPoundsToFootPoundsResults } from './InchPoundsToFootPoundsResults';
import {
  DEFAULT_INCH_POUNDS_TO_FOOT_POUNDS_INPUT,
  EMPTY_INCH_POUNDS_TO_FOOT_POUNDS_INPUT,
  INCH_POUNDS_PER_FOOT_POUND,
  type InchPoundsToFootPoundsFieldErrors,
  type InchPoundsToFootPoundsResult,
} from './types';
import { validateInchPoundsToFootPounds } from './validation';

function syncDraftFromResult(
  draft: InchPoundsToFootPoundsDraft,
  result: InchPoundsToFootPoundsResult
): InchPoundsToFootPoundsDraft {
  if (draft.source === 'inlbf') {
    return { ...draft, ftlbf: formatTorque(result.ftlbf) };
  }
  return { ...draft, inlbf: formatTorque(result.inlbf) };
}

export function InchPoundsToFootPoundsConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<InchPoundsToFootPoundsDraft>(() => {
    const initial = calculateInchPoundsToFootPounds(DEFAULT_INCH_POUNDS_TO_FOOT_POUNDS_INPUT);
    return {
      source: 'inlbf',
      inlbf: formatTorque(initial.inlbf),
      ftlbf: formatTorque(initial.ftlbf),
    };
  });
  const [errors, setErrors] = React.useState<InchPoundsToFootPoundsFieldErrors>({});
  const [result, setResult] = React.useState<InchPoundsToFootPoundsResult | null>(() =>
    calculateInchPoundsToFootPounds(DEFAULT_INCH_POUNDS_TO_FOOT_POUNDS_INPUT)
  );

  const evaluate = React.useCallback(
    (next: InchPoundsToFootPoundsDraft) => {
      const parsed = draftToInput(next);
      const validation = validateInchPoundsToFootPounds(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateInchPoundsToFootPounds(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    []
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(
    metadata.title,
    result ? draftToInput(draft) : null,
    result,
    pageUrl,
  );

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
            1 ft·lbf = {INCH_POUNDS_PER_FOOT_POUND} in·lbf
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <InchPoundsToFootPoundsForm
          draft={draft}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_INCH_POUNDS_TO_FOOT_POUNDS_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <InchPoundsToFootPoundsResults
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