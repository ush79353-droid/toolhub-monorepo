'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { GasOilRatioForm } from './GasOilRatioForm';
import { GasOilRatioResults } from './GasOilRatioResults';
import {
  createEmptyInput,
  type GasOilFieldErrors,
  type GasOilInput,
  type GasOilResult,
} from './types';
import { validateGasOilInputs } from './validation';

function inputsEqual(a: GasOilInput, b: GasOilInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GasOilRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateGasOilInputs(initial);
  const [baseline, setBaseline] = React.useState<GasOilInput>(() => initial);
  const [input, setInput] = React.useState<GasOilInput>(() => initial);
  const [errors, setErrors] = React.useState<GasOilFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<GasOilResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: GasOilInput) => {
    const validation = validateGasOilInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateGasOilInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: GasOilInput = {
      ...createEmptyInput(),
      ratio: '',
      gasVolume: '',
      oilVolume: '',
      totalMixtureVolume: '',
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
        'Gas Oil Ratio Calculator | Omega Calculators',
        '',
        result!.mode === 'calculateOil' &&
        result!.ratio != null &&
        result!.formattedOil &&
        result!.formattedGas
          ? `For a ${fmt(result!.ratio, 0)}:1 mixture, add ${result!.formattedOil} of two-stroke oil to ${result!.formattedGas} of gasoline.`
          : null,
        result!.formattedRatio
          ? `Gas-to-oil ratio: ${result!.formattedRatio}`
          : null,
        result!.formattedGas ? `Gasoline: ${result!.formattedGas}` : null,
        result!.formattedOil ? `Oil: ${result!.formattedOil}` : null,
        result!.formattedTotal
          ? `Total mixture: ${result!.formattedTotal}`
          : null,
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
            Gas Oil Ratio Mix
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Two-stroke premix · ratio · volumes
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GasOilRatioForm input={input} errors={errors} onChange={commit} />
        <GasOilRatioResults result={result} />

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
