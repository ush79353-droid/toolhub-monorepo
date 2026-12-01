'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, formatMoney } from './calculation';
import { HotTubCostForm } from './HotTubCostForm';
import { HotTubCostResults } from './HotTubCostResults';
import {
  createBlankInput,
  createEmptyInput,
  type HotTubFieldErrors,
  type HotTubInput,
  type HotTubResult,
} from './types';
import { evaluateHotTub } from './validation';

function inputsEqual(a: HotTubInput, b: HotTubInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HotTubCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHotTub(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HotTubFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<HotTubResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HotTubInput) => {
    const evaluation = evaluateHotTub(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateHotTub(fresh);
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
        'Hot Tub Cost Calculator | Omega Calculators',
        '',
        `Power: ${fmt(result!.powerKW, 3)} kW`,
        `Daily: ${fmt(result!.daily.energyKWh, 2)} kWh · ${formatMoney(result!.daily.cost, result!.currency)}`,
        `Monthly (30d): ${fmt(result!.monthly30.energyKWh, 2)} kWh · ${formatMoney(result!.monthly30.cost, result!.currency)}`,
        `Yearly (365d): ${fmt(result!.yearly365.energyKWh, 2)} kWh · ${formatMoney(result!.yearly365.cost, result!.currency)}`,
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
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Hot Tub Cost Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Electricity · heating · operating costs
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HotTubCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <HotTubCostResults result={result} />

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
