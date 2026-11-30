'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { UkCoinWeightForm } from './UkCoinWeightForm';
import { UkCoinWeightResults } from './UkCoinWeightResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type UkCoinWeightFieldErrors,
  type UkCoinWeightInput,
  type UkCoinWeightResult,
} from './types';
import { validateUkCoinWeightInput } from './validation';

function inputsEqual(a: UkCoinWeightInput, b: UkCoinWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function UkCoinWeightCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<UkCoinWeightInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<UkCoinWeightInput>(() => initial);
  const [errors, setErrors] = React.useState<UkCoinWeightFieldErrors>({});
  const [result, setResult] = React.useState<UkCoinWeightResult | null>(() =>
    validateUkCoinWeightInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: UkCoinWeightInput) => {
    const validation = validateUkCoinWeightInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateUkCoinWeightInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'UK Coin Weight Calculator',
        '',
        `1p: ${input.oneP}`,
        `2p: ${input.twoP}`,
        `5p: ${input.fiveP}`,
        `10p: ${input.tenP}`,
        `20p: ${input.twentyP}`,
        `50p: ${input.fiftyP}`,
        `£1: ${input.onePound}`,
        `£2: ${input.twoPound}`,
        `Total weight: ${result!.formattedDisplayWeight}`,
        `Face value of counts: ${result!.formattedFaceValue}`,
        '',
        result!.interpretation,
        result!.explanation,
        '',
        'Omega Calculators',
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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Estimate UK coin mass from Royal Mint standard weights.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UkCoinWeightForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <UkCoinWeightResults result={result} />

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
