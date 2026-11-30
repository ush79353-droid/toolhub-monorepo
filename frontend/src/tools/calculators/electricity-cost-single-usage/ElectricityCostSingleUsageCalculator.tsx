'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, formatMoney } from './calculation';
import { SingleUsageForm } from './SingleUsageForm';
import { SingleUsageResults } from './SingleUsageResults';
import {
  createBlankInput,
  createEmptyInput,
  type SingleUsageFieldErrors,
  type SingleUsageInput,
  type SingleUsageResult,
} from './types';
import { evaluateSingleUsage } from './validation';

function inputsEqual(a: SingleUsageInput, b: SingleUsageInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ElectricityCostSingleUsageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateSingleUsage(initial);
  const [baseline, setBaseline] = React.useState<SingleUsageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<SingleUsageInput>(() => initial);
  const [errors, setErrors] = React.useState<SingleUsageFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<SingleUsageResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: SingleUsageInput) => {
    const evaluation = evaluateSingleUsage(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateSingleUsage(fresh);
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
        'Electricity Cost – Single Usage | Omega Calculators',
        '',
        `Power: ${fmt(result!.powerWatts, 2)} W`,
        `Time: ${fmt(result!.durationHours, 4)} h`,
        `Energy: ${fmt(result!.energyKWh, 4)} kWh (${fmt(result!.energyWh, 2)} Wh)`,
        `Rate: ${formatMoney(result!.ratePerKWh, result!.currency)}/kWh`,
        `Cost: ${formatMoney(result!.totalCost, result!.currency)}`,
        '',
        'Single-session estimate only.',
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
            Electricity Cost – Single Usage
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            One session · watts · kWh · cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SingleUsageForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <SingleUsageResults result={result} />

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
