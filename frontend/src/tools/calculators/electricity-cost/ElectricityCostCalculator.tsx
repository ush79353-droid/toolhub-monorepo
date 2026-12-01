'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, formatMoney } from './calculation';
import { ElectricityCostForm } from './ElectricityCostForm';
import { ElectricityCostResults } from './ElectricityCostResults';
import {
  createBlankInput,
  createEmptyInput,
  type ElectricityCostFieldErrors,
  type ElectricityCostInput,
  type ElectricityCostResult,
} from './types';
import { evaluateElectricity } from './validation';

function inputsEqual(a: ElectricityCostInput, b: ElectricityCostInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ElectricityCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateElectricity(initial);
  const [baseline, setBaseline] = React.useState<ElectricityCostInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<ElectricityCostInput>(() => initial);
  const [errors, setErrors] = React.useState<ElectricityCostFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<ElectricityCostResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: ElectricityCostInput) => {
    const evaluation = evaluateElectricity(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateElectricity(fresh);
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
        'Electricity Cost Calculator | Omega Calculators',
        '',
        `Power: ${fmt(result!.powerWatts, 2)} W`,
        `Usage: ${fmt(result!.usageHours, 4)} h`,
        `Energy: ${fmt(result!.energyKWh, 4)} kWh`,
        `Energy charge: ${formatMoney(result!.energyCost, result!.currency)}`,
        `Total bill: ${formatMoney(result!.totalBill, result!.currency)}`,
        `Daily / monthly / yearly: ${formatMoney(result!.dailyCost, result!.currency)} / ${formatMoney(result!.monthlyCost, result!.currency)} / ${formatMoney(result!.annualCost, result!.currency)}`,
        '',
        'Estimates only — not an official utility bill.',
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
            Electricity Cost Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Watts · kWh · appliance bills
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ElectricityCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <ElectricityCostResults result={result} />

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
