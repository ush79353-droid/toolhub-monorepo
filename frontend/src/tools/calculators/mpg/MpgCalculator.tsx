'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { MpgForm } from './MpgForm';
import { MpgResults } from './MpgResults';
import {
  createEmptyInput,
  type MpgFieldErrors,
  type MpgInput,
  type MpgResult,
} from './types';
import { validateMpgInputs } from './validation';

function inputsEqual(a: MpgInput, b: MpgInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MpgCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateMpgInputs(initial);
  const [baseline, setBaseline] = React.useState<MpgInput>(() => initial);
  const [input, setInput] = React.useState<MpgInput>(() => initial);
  const [errors, setErrors] = React.useState<MpgFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<MpgResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: MpgInput) => {
    const validation = validateMpgInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateMpgInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: MpgInput = {
      ...createEmptyInput(),
      distance: '',
      fuelUsed: '',
      fuelEconomy: '',
      tripDistance: '',
      fuelPrice: '',
      availableFuel: '',
      compareEconomyB: '',
      compareDistance: '',
      previousEconomy: '',
      newEconomy: '',
      showTripCost: false,
      showRange: false,
      showCompare: false,
      showImprove: false,
    };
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
        'MPG Calculator | Omega Calculators',
        '',
        `${result!.distanceDisplay} ÷ ${result!.fuelUsedDisplay} = ${result!.economyDisplay} (${fmt(result!.mpgUS)} US mpg).`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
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
            MPG Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Miles per gallon · fuel economy · trip cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MpgForm
          input={input}
          errors={errors}
          onChange={commit}
          computedDistance={result ? fmt(result.distanceValue) : undefined}
          computedFuel={result ? fmt(result.fuelUsedValue) : undefined}
          computedEconomy={result ? fmt(result.economyValue) : undefined}
        />
        <MpgResults result={result} />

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
