'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { HarryPotterCurrencyForm } from './HarryPotterCurrencyForm';
import { HarryPotterCurrencyResults } from './HarryPotterCurrencyResults';
import {
  createBlankInput,
  createEmptyInput,
  type HarryPotterCurrencyFieldErrors,
  type HarryPotterCurrencyInput,
  type HarryPotterCurrencyResult,
} from './types';
import { evaluateHarryPotterCurrency } from './validation';

function inputsEqual(
  a: HarryPotterCurrencyInput,
  b: HarryPotterCurrencyInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HarryPotterCurrencyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHarryPotterCurrency(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HarryPotterCurrencyFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<HarryPotterCurrencyResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HarryPotterCurrencyInput) => {
    const evaluation = evaluateHarryPotterCurrency(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateHarryPotterCurrency(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const hasAnyInput =
    input.mode === 'mixed'
      ? Boolean(
          input.galleons.trim() ||
            input.sickles.trim() ||
            input.knuts.trim()
        )
      : Boolean(input.fromAmount.trim());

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
            Harry Potter Currency Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Galleons · Sickles · Knuts
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HarryPotterCurrencyForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <HarryPotterCurrencyResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !hasAnyInput}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
