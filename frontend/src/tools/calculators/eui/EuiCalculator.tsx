'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { EuiForm } from './EuiForm';
import { EuiResults } from './EuiResults';
import {
  EUI_UNIT_LABELS,
  createBlankInput,
  createEmptyInput,
  type EuiFieldErrors,
  type EuiInput,
  type EuiResult,
} from './types';
import { evaluateEui } from './validation';

function inputsEqual(a: EuiInput, b: EuiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function EuiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateEui(initial);
  const [baseline, setBaseline] = React.useState<EuiInput>(() => initial);
  const [input, setInput] = React.useState<EuiInput>(() => initial);
  const [errors, setErrors] = React.useState<EuiFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<EuiResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: EuiInput) => {
    const evaluation = evaluateEui(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateEui(fresh);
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
        'EUI Calculator – Energy Use Intensity | Omega Calculators',
        '',
        `EUI: ${fmt(result!.displayEui, 4)} ${EUI_UNIT_LABELS[result!.displayEuiUnit]}`,
        `≈ ${fmt(result!.euiKWhPerM2, 4)} kWh/m²/year`,
        `≈ ${fmt(result!.euiKBtuPerFt2, 4)} kBtu/ft²/year`,
        `Energy: ${fmt(result!.annualEnergyKWh, 2)} kWh/year`,
        `Area: ${fmt(result!.floorAreaM2, 2)} m²`,
        '',
        'Context required — lower EUI is not automatically better performance.',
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
            EUI Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Energy Use Intensity · building benchmarking
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EuiForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <EuiResults result={result} />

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
