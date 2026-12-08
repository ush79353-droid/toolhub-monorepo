'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AgeToBirthdayForm } from './AgeToBirthdayForm';
import { AgeToBirthdayResults } from './AgeToBirthdayResults';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type AgeToBirthdayFieldErrors,
  type AgeToBirthdayInput,
  type AgeToBirthdayResult,
} from './types';
import {
  clearAgeToBirthdayCalculator,
  evaluateAgeToBirthday,
  resetAgeToBirthdayCalculator,
} from './validation';

function inputsEqual(a: AgeToBirthdayInput, b: AgeToBirthdayInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AgeToBirthdayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialEval = evaluateAgeToBirthday(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<AgeToBirthdayFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<AgeToBirthdayResult | null>(
    () => initialEval.result,
  );

  const commit = (next: AgeToBirthdayInput) => {
    const evaluation = evaluateAgeToBirthday(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = resetAgeToBirthdayCalculator(input.mode);
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = clearAgeToBirthdayCalculator(input.mode);
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result?.summaryText ?? '';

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
            Age to Birthday Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Age ↔ date of birth · optional hours & minutes
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <AgeToBirthdayForm input={input} errors={errors} onChange={commit} />
        {result ? <AgeToBirthdayResults result={result} /> : null}
        {result ? (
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
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
