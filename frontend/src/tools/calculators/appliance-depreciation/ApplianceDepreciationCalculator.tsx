'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMoney, fmt } from './calculation';
import { ApplianceDepreciationForm } from './ApplianceDepreciationForm';
import { ApplianceDepreciationResults } from './ApplianceDepreciationResults';
import {
  APPLIANCE_LABELS,
  METHOD_LABELS,
  createBlankInput,
  createEmptyInput,
  type ApplianceDepreciationFieldErrors,
  type ApplianceDepreciationInput,
  type ApplianceDepreciationResult,
} from './types';
import { validateApplianceDepreciationInputs } from './validation';

function inputsEqual(
  a: ApplianceDepreciationInput,
  b: ApplianceDepreciationInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ApplianceDepreciationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateApplianceDepreciationInputs(initial);
  const [baseline, setBaseline] = React.useState<ApplianceDepreciationInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<ApplianceDepreciationInput>(
    () => initial,
  );
  const [errors, setErrors] =
    React.useState<ApplianceDepreciationFieldErrors>(
      () => initialValidation.errors,
    );
  const [result, setResult] =
    React.useState<ApplianceDepreciationResult | null>(
      () => initialValidation.result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    advanced: false,
    chart: false,
    schedule: false,
  });

  const commit = (next: ApplianceDepreciationInput) => {
    const validation = validateApplianceDepreciationInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateApplianceDepreciationInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ advanced: false, chart: false, schedule: false });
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
        'Appliance Depreciation Calculator | Omega Calculators',
        '',
        `Appliance: ${APPLIANCE_LABELS[result!.applianceType]}`,
        `Method: ${METHOD_LABELS[result!.method]}`,
        `Age: ${fmt(result!.ageYears, 2)} years`,
        `Starting / replacement: ${formatMoney(result!.startingValue, result!.currency)}`,
        `Rate: ${fmt(result!.annualRate * 100, 2)}%`,
        `Estimated current value: ${formatMoney(result!.currentValue, result!.currency)}`,
        `Accumulated depreciation: ${formatMoney(result!.accumulatedDepreciation, result!.currency)}`,
        `Value remaining: ${fmt(result!.remainingPercentage, 2)}%`,
        '',
        'Approximate estimate — not an insurance payout or tax determination.',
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
            Appliance Depreciation Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Cost · age · rate · estimated value
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ApplianceDepreciationForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <ApplianceDepreciationResults result={result} />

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
