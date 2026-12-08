'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { swapTimeZones } from './calculation';
import { TimeZoneForm } from './TimeZoneForm';
import { TimeZoneResults } from './TimeZoneResults';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type TimeZoneFieldErrors,
  type TimeZoneInput,
  type TimeZoneResult,
} from './types';
import {
  clearTimeZoneCalculator,
  evaluateTimeZone,
  resetTimeZoneCalculator,
} from './validation';

function inputsEqual(a: TimeZoneInput, b: TimeZoneInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TimeZoneCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialEval = evaluateTimeZone(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [draft, setDraft] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TimeZoneFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<TimeZoneResult | null>(
    () => initialEval.result,
  );

  const run = (next: TimeZoneInput) => {
    const evaluation = evaluateTimeZone(next);
    setDraft(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleCalculate = () => run(draft);

  const handleSwap = () => {
    const swapped = swapTimeZones(draft);
    setDraft(swapped);
  };

  const handleReload = () => {
    const fresh = resetTimeZoneCalculator();
    setBaseline(fresh);
    run(fresh);
  };

  const handleClear = () => {
    const blank = clearTimeZoneCalculator();
    setBaseline(blank);
    setDraft(blank);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(draft, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result?.summaryText ?? '';
  const showDisambiguation =
    result?.status === 'ambiguous' || Boolean(errors.ambiguous);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Time Zone Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            IANA zones · DST-aware · date &amp; time convert
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <TimeZoneForm
          input={draft}
          errors={errors}
          showDisambiguation={showDisambiguation}
          onChange={setDraft}
          onCalculate={handleCalculate}
          onSwap={handleSwap}
          onClear={handleClear}
        />
        {result ? <TimeZoneResults result={result} /> : null}
        {result && result.status !== 'nonexistent' ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
