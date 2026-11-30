'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMass, formatMoney, fmt } from './calculation';
import { BeanBagFillingForm } from './BeanBagFillingForm';
import { BeanBagFillingResults } from './BeanBagFillingResults';
import {
  createBlankInput,
  createEmptyInput,
  type BeanBagFillingFieldErrors,
  type BeanBagFillingInput,
  type BeanBagFillingResult,
} from './types';
import { validateBeanBagInputs } from './validation';

function inputsEqual(
  a: BeanBagFillingInput,
  b: BeanBagFillingInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BeanBagFillingCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBeanBagInputs(initial);
  const [baseline, setBaseline] = React.useState<BeanBagFillingInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BeanBagFillingInput>(() => initial);
  const [errors, setErrors] = React.useState<BeanBagFillingFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BeanBagFillingResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BeanBagFillingInput) => {
    const validation = validateBeanBagInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBeanBagInputs(fresh);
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
        'Bean Bag Filling Calculator | Omega Calculators',
        '',
        `Volume ≈ ${fmt(result!.geometricVolumeLiters, 1)} L (${fmt(result!.geometricVolumeM3, 4)} m³)`,
        `Fill ${fmt(result!.targetFillPercent, 0)}% · density ${fmt(result!.densityKgPerM3, 1)} kg/m³`,
        `Filling mass: ${formatMass(result!.requiredFillMassKg, 'kg')}`,
        `Packages: exact ${fmt(result!.exactPackageCount, 2)} · buy ${result!.purchasePackageCount}`,
        result!.estimatedCost != null
          ? `Est. cost: ${formatMoney(result!.estimatedCost, result!.currency)}`
          : '',
        '',
        'Estimate only — shape, compression, and bulk density affect real needs.',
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
            Bean Bag Filling Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Volume · weight · packages
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BeanBagFillingForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <BeanBagFillingResults result={result} />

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
