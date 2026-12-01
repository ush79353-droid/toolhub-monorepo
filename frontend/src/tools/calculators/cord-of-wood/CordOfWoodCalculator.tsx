'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMoney, fmt } from './calculation';
import { CordOfWoodForm } from './CordOfWoodForm';
import { CordOfWoodResults } from './CordOfWoodResults';
import {
  createBlankInput,
  createEmptyInput,
  type CordOfWoodFieldErrors,
  type CordOfWoodInput,
  type CordOfWoodResult,
} from './types';
import { validateWoodStackInputs } from './validation';

function inputsEqual(a: CordOfWoodInput, b: CordOfWoodInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CordOfWoodCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateWoodStackInputs(initial);
  const [baseline, setBaseline] = React.useState<CordOfWoodInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CordOfWoodInput>(() => initial);
  const [errors, setErrors] = React.useState<CordOfWoodFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<CordOfWoodResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CordOfWoodInput) => {
    const validation = validateWoodStackInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateWoodStackInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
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
        'Cord of Wood Calculator | Omega Calculators',
        '',
        `Volume: ${fmt(result!.totalVolumeFt3, 4)} ft³ (${fmt(result!.totalVolumeM3, 6)} m³)`,
        `Full cords: ${fmt(result!.fullCords, 4)} (${fmt(result!.fullCordPercentage, 2)}%)`,
        `Face cords (${fmt(result!.referenceLogLengthIn, 0)} in ref): ${fmt(result!.faceCords, 4)}`,
        result!.estimatedTotalCost != null
          ? `Est. total: ${formatMoney(result!.estimatedTotalCost, result!.currency)}`
          : '',
        '',
        'Stacked volume includes air gaps. Confirm local sales definitions.',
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
            Cord of Wood Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Stack volume · full & face cords
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CordOfWoodForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <CordOfWoodResults result={result} />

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
