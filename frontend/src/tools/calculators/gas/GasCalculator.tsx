'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { fmt } from './calculation';
import { GasForm } from './GasForm';
import { GasResults } from './GasResults';
import {
  createEmptyInput,
  type GasFieldErrors,
  type GasInput,
  type GasResult,
} from './types';
import { validateGasInputs } from './validation';

function inputsEqual(a: GasInput, b: GasInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GasCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateGasInputs(initial);
  const [baseline, setBaseline] = React.useState<GasInput>(() => initial);
  const [input, setInput] = React.useState<GasInput>(() => initial);
  const [errors, setErrors] = React.useState<GasFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<GasResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: GasInput) => {
    const validation = validateGasInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateGasInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: GasInput = {
      ...createEmptyInput(),
      oneWayDistance: '',
      fuelPrice: '',
      fuelEfficiency: '',
      passengers: '',
      isRoundTrip: false,
      availableFuel: '',
      tripsPerWeek: '',
      comparisonEfficiency: '',
      consumptionReductionPercent: '',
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
        'Gas Calculator | Omega Calculators',
        '',
        `A ${fmt(result!.totalDistanceKm)} km ${result!.isRoundTrip ? 'round-trip' : 'one-way'} trip with ${fmt(result!.economyL100)} L/100 km and a fuel price of ${money(result!.pricePerLiter)}/L requires approximately ${fmt(result!.fuelRequiredLiters)} liters of fuel and costs ${money(result!.totalFuelCost)}.`,
        result!.costPerPerson != null
          ? `Cost per person (${result!.passengers}): ${money(result!.costPerPerson)}`
          : null,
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
            Gas Cost &amp; Consumption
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
        <GasForm input={input} errors={errors} onChange={commit} />
        <GasResults result={result} />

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
