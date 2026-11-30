'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { TeslaChargingCostForm } from './TeslaChargingCostForm';
import { TeslaChargingCostResults } from './TeslaChargingCostResults';
import {
  createBlankInput,
  createEmptyInput,
  type TeslaChargingFieldErrors,
  type TeslaChargingInput,
  type TeslaChargingResult,
} from './types';
import { validateTeslaChargingInputs } from './validation';

function inputsEqual(a: TeslaChargingInput, b: TeslaChargingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TeslaChargingCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateTeslaChargingInputs(initial);
  const [baseline, setBaseline] = React.useState<TeslaChargingInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<TeslaChargingInput>(() => initial);
  const [errors, setErrors] = React.useState<TeslaChargingFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<TeslaChargingResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: TeslaChargingInput) => {
    const validation = validateTeslaChargingInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateTeslaChargingInputs(fresh);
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
  const shareable =
    result != null &&
    (result.fullChargeCostDisplay != null || result.drivingCostDisplay != null);

  const summary = shareable
    ? [
        'Tesla Charging Cost Calculator | Omega Calculators',
        '',
        `Battery ${input.batteryCapacity} ${input.batteryCapacityUnit} | Rate ${input.electricityPrice}/${input.currency} per kWh | Full charge ${result!.fullChargeCostDisplay ?? '—'}`,
        result!.drivingCostDisplay
          ? `Driving ${input.drivingDistance} ${input.distanceUnit}: ${result!.drivingCostDisplay} (${result!.drivingEnergyDisplay})`
          : '',
        result!.partialChargingCostDisplay
          ? `Partial charge: ${result!.partialChargingCostDisplay}`
          : '',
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
            Tesla Charging Cost Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Charge · drive · SOC chart
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TeslaChargingCostForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <TeslaChargingCostResults result={result} />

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
