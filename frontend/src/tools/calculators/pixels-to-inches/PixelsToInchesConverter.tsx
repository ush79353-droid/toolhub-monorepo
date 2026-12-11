'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculatePixelsToInches, formatMeasure, formatResultSummary } from './calculation';
import {
  PixelsToInchesForm,
  draftToInput,
  inputToDraft,
  type PixelsToInchesDraft,
} from './PixelsToInchesForm';
import { PixelsToInchesResults } from './PixelsToInchesResults';
import {
  DEFAULT_PIXELS_TO_INCHES_INPUT,
  EMPTY_PIXELS_TO_INCHES_INPUT,
  type PixelsToInchesFieldErrors,
  type PixelsToInchesResult,
} from './types';
import { validatePixelsToInches } from './validation';

function syncDraftFromResult(
  draft: PixelsToInchesDraft,
  result: PixelsToInchesResult
): PixelsToInchesDraft {
  if (draft.source === 'inches') {
    return { ...draft, pixels: formatMeasure(result.pixels) };
  }
  return { ...draft, inches: formatMeasure(result.inches) };
}

export function PixelsToInchesConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<PixelsToInchesDraft>(() =>
    inputToDraft(DEFAULT_PIXELS_TO_INCHES_INPUT)
  );
  const [errors, setErrors] = React.useState<PixelsToInchesFieldErrors>({});
  const [result, setResult] = React.useState<PixelsToInchesResult | null>(() =>
    calculatePixelsToInches(DEFAULT_PIXELS_TO_INCHES_INPUT)
  );

  const evaluate = React.useCallback((next: PixelsToInchesDraft) => {
    const parsed = draftToInput(next);
    const validation = validatePixelsToInches(parsed);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setResult(null);
      setDraft(next);
      return;
    }
    const nextResult = calculatePixelsToInches(parsed);
    setResult(nextResult);
    setDraft(syncDraftFromResult(next, nextResult));
  }, []);

  const invalid = Object.keys(errors).length > 0;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    invalid || !result ? '' : formatResultSummary(metadata.title, result, pageUrl);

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
            inches = pixels ÷ PPI · default 96 PPI
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <PixelsToInchesForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            const fresh = inputToDraft(EMPTY_PIXELS_TO_INCHES_INPUT);
            setDraft(fresh);
            setErrors({});
            setResult(null);
          }}
        />
        <PixelsToInchesResults result={result} invalid={invalid} />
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