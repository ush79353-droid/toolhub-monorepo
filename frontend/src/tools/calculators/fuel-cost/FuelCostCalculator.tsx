'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { fmt } from './calculation';
import { FuelCostForm } from './FuelCostForm';
import { FuelCostResults } from './FuelCostResults';
import {
  createEmptyInput,
  type FuelCostFieldErrors,
  type FuelCostInput,
  type FuelCostResult,
} from './types';
import { validateFuelCostInputs } from './validation';

function inputsEqual(a: FuelCostInput, b: FuelCostInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FuelCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateFuelCostInputs(initial);
  const [baseline, setBaseline] = React.useState<FuelCostInput>(() => initial);
  const [input, setInput] = React.useState<FuelCostInput>(() => initial);
  const [errors, setErrors] = React.useState<FuelCostFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<FuelCostResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: FuelCostInput) => {
    const validation = validateFuelCostInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateFuelCostInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: FuelCostInput = {
      ...createEmptyInput(),
      oneWayDistance: '',
      fuelPrice: '',
      fuelEfficiency: '',
      passengers: '',
      isRoundTrip: false,
      useEstimatedEfficiency: false,
    };
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const money = (n: number) =>
    result ? formatCurrencyValue(n, result.currency) : String(n);

  const summary = shareable
    ? [
        'Fuel Cost Calculator | Omega Calculators',
        '',
        `Trip: ${result!.isRoundTrip ? 'round trip' : 'one-way'}`,
        `Total distance: ${fmt(result!.totalDistanceKm)} km`,
        `Economy: ${fmt(result!.economyL100)} L/100 km`,
        `Fuel used: ${fmt(result!.fuelUsedLiters)} L`,
        `Fuel cost: ${money(result!.totalFuelCost)}`,
        result!.costPerKm != null
          ? `Cost per km: ${money(result!.costPerKm)}`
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
            Fuel Cost &amp; Consumption
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Distance · economy · pump price
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FuelCostForm input={input} errors={errors} onChange={commit} />
        <FuelCostResults result={result} />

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
