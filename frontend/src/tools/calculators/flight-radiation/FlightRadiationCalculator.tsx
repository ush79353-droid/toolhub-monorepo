'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, fromMicrosieverts } from './calculation';
import { FlightRadiationForm } from './FlightRadiationForm';
import { FlightRadiationResults } from './FlightRadiationResults';
import {
  createEmptyInput,
  type FlightRadiationFieldErrors,
  type FlightRadiationInput,
  type FlightRadiationResult,
} from './types';
import { validateFlightRadiationInputs } from './validation';

function inputsEqual(
  a: FlightRadiationInput,
  b: FlightRadiationInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FlightRadiationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateFlightRadiationInputs(initial);
  const [baseline, setBaseline] = React.useState<FlightRadiationInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<FlightRadiationInput>(() => initial);
  const [errors, setErrors] = React.useState<FlightRadiationFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<FlightRadiationResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: FlightRadiationInput) => {
    const validation = validateFlightRadiationInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateFlightRadiationInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: FlightRadiationInput = {
      ...createEmptyInput(),
      flightDuration: '',
      doseRate: '',
      numberOfFlights: '',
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
        'Flight Radiation Calculator | Omega Calculators',
        '',
        `Flight duration: ${fmt(result!.flightHours, 4)} h`,
        `Dose rate: ${fmt(result!.doseRateUSvPerH, 4)} µSv/h`,
        result!.numberOfFlights > 1
          ? `Number of flights: ${result!.numberOfFlights}`
          : null,
        `Estimated dose: ${result!.formattedDose}`,
        `Equivalent: ${fmt(result!.doseMicrosieverts, 4)} µSv (${fmt(fromMicrosieverts(result!.doseMicrosieverts, 'mSv'), 6)} mSv)`,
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
            Flight Radiation
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Cosmic dose ≈ rate × time
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FlightRadiationForm input={input} errors={errors} onChange={commit} />
        <FlightRadiationResults result={result} />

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
