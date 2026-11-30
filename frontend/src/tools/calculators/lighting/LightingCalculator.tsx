'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { LightingForm } from './LightingForm';
import { LightingResults } from './LightingResults';
import { roundN } from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  type LightingFieldErrors,
  type LightingInput,
  type LightingResult,
} from './types';
import { evaluateLighting } from './validation';

function inputsEqual(a: LightingInput, b: LightingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function LightingCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateLighting(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<LightingFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<LightingResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: LightingInput) => {
    const evaluation = evaluateLighting(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateLighting(fresh);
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
        'Lighting Calculator | Omega Calculators',
        '',
        result!.explanation,
        `Area: ${roundN(result!.breakdown.roomAreaM2, 3)} m²`,
        `Target: ${roundN(result!.breakdown.targetLux, 1)} lux`,
        `Lamp lumens: ${roundN(result!.breakdown.requiredLampLumens, 0)} lm`,
        `Bulbs: ${result!.breakdown.bulbsRequired}`,
        result!.breakdown.dailyElectricityCost > 0
          ? `Daily cost: ${formatCurrencyValue(result!.breakdown.dailyElectricityCost, result!.currency)}`
          : '',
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
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Lighting Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Lux · lumens · bulb count
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LightingForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <LightingResults result={result} />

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
