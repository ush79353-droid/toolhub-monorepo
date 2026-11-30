'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { HouseCleaningCostForm } from './HouseCleaningCostForm';
import { HouseCleaningCostResults } from './HouseCleaningCostResults';
import {
  FREQUENCY_LABELS,
  MODE_LABELS,
  createBlankInput,
  createEmptyInput,
  type HouseCleaningFieldErrors,
  type HouseCleaningInput,
  type HouseCleaningResult,
} from './types';
import { evaluateHouseCleaning } from './validation';

function inputsEqual(a: HouseCleaningInput, b: HouseCleaningInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HouseCleaningCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHouseCleaning(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HouseCleaningFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<HouseCleaningResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HouseCleaningInput) => {
    const evaluation = evaluateHouseCleaning(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateHouseCleaning(fresh);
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
    ? [
        'House Cleaning Cost Calculator | Omega Calculators',
        '',
        `Method: ${MODE_LABELS[result!.mode]}`,
        `Frequency: ${FREQUENCY_LABELS[result!.frequency]}`,
        `Final estimate: ${formatCurrencyValue(result!.breakdown.finalCost, result!.currency)}`,
        `Base: ${formatCurrencyValue(result!.breakdown.baseCost, result!.currency)}`,
        `Extras: ${formatCurrencyValue(result!.breakdown.extrasCost, result!.currency)}`,
        result!.explanation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            House Cleaning Cost Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Hourly · area · rooms · extras
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HouseCleaningCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <HouseCleaningCostResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
