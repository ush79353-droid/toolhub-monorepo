'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { fmt } from './calculation';
import { DriveTimeForm } from './DriveTimeForm';
import { DriveTimeResults } from './DriveTimeResults';
import {
  createEmptyInput,
  type DriveTimeFieldErrors,
  type DriveTimeInput,
  type DriveTimeResult,
} from './types';
import { validateDriveTimeInputs } from './validation';

function inputsEqual(a: DriveTimeInput, b: DriveTimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DriveTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateDriveTimeInputs(initial);
  const [baseline, setBaseline] = React.useState<DriveTimeInput>(() => initial);
  const [input, setInput] = React.useState<DriveTimeInput>(() => initial);
  const [errors, setErrors] = React.useState<DriveTimeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<DriveTimeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: DriveTimeInput) => {
    const validation = validateDriveTimeInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateDriveTimeInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: DriveTimeInput = {
      ...createEmptyInput(),
      distance: '',
      averageSpeed: '',
      breakDuration: '',
      departureLocal: '',
      arrivalLocal: '',
      fuelEfficiency: '',
      fuelPrice: '',
      parkingCost: '',
      tollCost: '',
      otherExpenses: '',
      passengers: '',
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
        'Drive Time Calculator | Omega Calculators',
        '',
        `Distance: ${fmt(result!.distanceKm)} km`,
        `Average speed: ${fmt(result!.averageSpeedKmh)} km/h`,
        `Driving time: ${result!.drivingTimeLabel}`,
        `Breaks: ${result!.breakTimeLabel}`,
        `Total duration: ${result!.totalTripLabel}`,
        `Departure: ${result!.departureLabel ?? '—'}`,
        `Arrival: ${result!.arrivalLabel ?? '—'}`,
        '',
        `Fuel used: ${fmt(result!.fuelUsedLiters)} L`,
        `Fuel cost: ${money(result!.fuelCost)}`,
        `Additional: ${money(result!.additionalExpenses)}`,
        `Total cost: ${money(result!.totalTripCost)}`,
        `Cost per person: ${money(result!.costPerPerson)}`,
        result!.costPerKm != null
          ? `Cost per km: ${money(result!.costPerKm)}/km`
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
            Drive Time &amp; Cost
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Duration, schedule, fuel &amp; cost split
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DriveTimeForm input={input} errors={errors} onChange={commit} />
        <DriveTimeResults result={result} />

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
