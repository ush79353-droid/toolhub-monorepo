'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, formatMoney } from './calculation';
import { GasVsElectricDryerForm } from './GasVsElectricDryerForm';
import { GasVsElectricDryerResults } from './GasVsElectricDryerResults';
import {
  createBlankInput,
  createEmptyInput,
  type DryerComparisonResult,
  type DryerCostInput,
  type DryerFieldErrors,
} from './types';
import { evaluateDryer } from './validation';

function inputsEqual(a: DryerCostInput, b: DryerCostInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GasVsElectricDryerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateDryer(initial);
  const [baseline, setBaseline] = React.useState<DryerCostInput>(() => initial);
  const [input, setInput] = React.useState<DryerCostInput>(() => initial);
  const [errors, setErrors] = React.useState<DryerFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<DryerComparisonResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: DryerCostInput) => {
    const evaluation = evaluateDryer(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateDryer(fresh);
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
        'Gas vs Electric Dryer Calculator | Omega Calculators',
        '',
        `Electric / load: ${formatMoney(result!.electric.totalCostPerLoad, result!.currency)}`,
        `Gas / load: ${formatMoney(result!.gas.totalCostPerLoad, result!.currency)}`,
        `Electric annual: ${formatMoney(result!.electric.annualCost, result!.currency)}`,
        `Gas annual: ${formatMoney(result!.gas.annualCost, result!.currency)}`,
        `Difference (electric − gas): ${formatMoney(result!.annualCostDifference, result!.currency)}/year`,
        result!.percentageDifference != null
          ? `Relative vs electric: ${fmt(result!.percentageDifference, 2)}%`
          : '',
        result!.explanation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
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
            Gas vs Electric Dryer
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Operating cost comparison · electricity &amp; natural gas
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GasVsElectricDryerForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <GasVsElectricDryerResults result={result} />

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
