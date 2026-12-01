'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BoostHorsepowerForm } from './BoostHorsepowerForm';
import { BoostHorsepowerResults } from './BoostHorsepowerResults';
import {
  createEmptyInput,
  createExampleInput,
  type BoostHorsepowerFieldErrors,
  type BoostHorsepowerInput,
  type BoostHorsepowerResult,
} from './types';
import { validateBoostInputs } from './validation';

function inputsEqual(a: BoostHorsepowerInput, b: BoostHorsepowerInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BoostHorsepowerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<BoostHorsepowerInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BoostHorsepowerInput>(() => initial);
  const [errors, setErrors] = React.useState<BoostHorsepowerFieldErrors>({});
  const [result, setResult] = React.useState<BoostHorsepowerResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BoostHorsepowerInput) => {
    const validation = validateBoostInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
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
        'Boost Horsepower Calculator',
        '',
        `Mode: ${result!.mode}`,
        `Original: ${result!.originalHorsepowerHp.toFixed(2)} hp`,
        `Boost: ${result!.boostPressurePsi.toFixed(2)} psi`,
        `Atmosphere: ${result!.atmosphericPressurePsi.toFixed(2)} psi`,
        `Pressure ratio: ${result!.pressureRatio.toFixed(4)}`,
        `Ideal boosted: ${result!.boostedHorsepowerHp.toFixed(2)} hp`,
        `Gain: ${result!.horsepowerGainHp.toFixed(2)} hp (${result!.percentageIncrease.toFixed(2)}%)`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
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
          <h2 className="text-[15px] font-semibold text-accent">
            Horsepower Boost
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Ideal boosted HP from boost pressure &amp; atmosphere
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BoostHorsepowerForm
          input={input}
          errors={errors}
          onChange={commit}
          onLoadExample={() => commit(createExampleInput())}
        />
        <BoostHorsepowerResults result={result} />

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
