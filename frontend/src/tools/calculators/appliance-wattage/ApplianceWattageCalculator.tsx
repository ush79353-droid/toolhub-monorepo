'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatEnergy, formatMoney, fmt } from './calculation';
import { ApplianceWattageForm } from './ApplianceWattageForm';
import { ApplianceWattageResults } from './ApplianceWattageResults';
import {
  createBlankInput,
  createEmptyInput,
  type ApplianceWattageFieldErrors,
  type ApplianceWattageInput,
  type ApplianceWattageResult,
} from './types';
import { validateApplianceWattageInputs } from './validation';

function inputsEqual(
  a: ApplianceWattageInput,
  b: ApplianceWattageInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ApplianceWattageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateApplianceWattageInputs(initial);
  const [baseline, setBaseline] = React.useState<ApplianceWattageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<ApplianceWattageInput>(() => initial);
  const [errors, setErrors] = React.useState<ApplianceWattageFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<ApplianceWattageResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: ApplianceWattageInput) => {
    const validation = validateApplianceWattageInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateApplianceWattageInputs(fresh);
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
        'Appliance Wattage Calculator | Omega Calculators',
        '',
        ...result!.applianceResults.map(
          (a) =>
            `${a.name}: ${fmt(a.powerWatts, 0)} W ×${a.quantity} · ${fmt(a.hoursPerDay, 2)} h/d · duty ${fmt(a.dutyCyclePercent, 0)}% → ${fmt(a.monthlyKWh, 1)} kWh (${formatMoney(a.monthlyCost, result!.currency)})`,
        ),
        '',
        `Total monthly: ${formatEnergy(result!.monthlyKWh, 1)}`,
        `Rate: ${fmt(result!.pricePerKWh, 4)} / kWh`,
        `Energy cost: ${formatMoney(result!.monthlyEnergyCost, result!.currency)}`,
        result!.fixedMonthlyCharges > 0
          ? `Fixed: ${formatMoney(result!.fixedMonthlyCharges, result!.currency)} · Total est.: ${formatMoney(result!.monthlyTotalCost, result!.currency)}`
          : '',
        '',
        'Estimate only — not a utility bill.',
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
            Appliance Wattage Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Watts · kWh · operating cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ApplianceWattageForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <ApplianceWattageResults result={result} />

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
