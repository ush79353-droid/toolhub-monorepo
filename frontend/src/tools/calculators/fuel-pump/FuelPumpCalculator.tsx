'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { FuelPumpForm } from './FuelPumpForm';
import { FuelPumpResults } from './FuelPumpResults';
import {
  createEmptyInput,
  type FuelPumpFieldErrors,
  type FuelPumpInput,
  type FuelPumpResult,
} from './types';
import { validateFuelPumpInputs } from './validation';

function inputsEqual(a: FuelPumpInput, b: FuelPumpInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FuelPumpCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateFuelPumpInputs(initial);
  const [baseline, setBaseline] = React.useState<FuelPumpInput>(() => initial);
  const [input, setInput] = React.useState<FuelPumpInput>(() => initial);
  const [errors, setErrors] = React.useState<FuelPumpFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<FuelPumpResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: FuelPumpInput) => {
    const validation = validateFuelPumpInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateFuelPumpInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: FuelPumpInput = {
      ...createEmptyInput(),
      power: '',
      bsfc: '',
      fuelDensity: '',
      baseFuelPressure: '',
      boostPressure: '',
      pressureLoss: '',
      safetyMarginPercent: '',
      pumpCurveRaw: '',
      bsfcManual: true,
      densityManual: true,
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
        'Fuel Pump Calculator | Omega Calculators',
        '',
        `Power: ${fmt(result!.horsepower)} hp`,
        `BSFC: ${fmt(result!.bsfcUsed, 3)} lb/(hp·hr)`,
        `Density: ${fmt(result!.densityUsed, 3)} kg/L`,
        `Fuel demand: ${fmt(result!.requiredFuelFlowLitersPerHour)} L/hr`,
        `Target with margin: ${fmt(result!.targetPumpFlowLitersPerHour)} L/hr`,
        `Rail pressure: ${result!.formattedRailPressure}`,
        `Est. pump outlet: ${result!.formattedOutletPressure}`,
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
            Fuel Pump Flow &amp; Pressure
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Demand from HP × BSFC · rail by control mode
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FuelPumpForm input={input} errors={errors} onChange={commit} />
        <FuelPumpResults result={result} />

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
