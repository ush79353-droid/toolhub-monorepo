'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { MilesPerYearForm } from './MilesPerYearForm';
import { MilesPerYearResults } from './MilesPerYearResults';
import {
  createEmptyInput,
  type MilesPerYearFieldErrors,
  type MilesPerYearInput,
  type MilesPerYearResult,
} from './types';
import { validateMilesPerYearInputs } from './validation';

function inputsEqual(a: MilesPerYearInput, b: MilesPerYearInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MilesPerYearCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateMilesPerYearInputs(initial);
  const [baseline, setBaseline] = React.useState<MilesPerYearInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<MilesPerYearInput>(() => initial);
  const [errors, setErrors] = React.useState<MilesPerYearFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<MilesPerYearResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: MilesPerYearInput) => {
    const validation = validateMilesPerYearInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateMilesPerYearInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: MilesPerYearInput = {
      ...createEmptyInput(),
      distance: '',
      oneWayCommute: '',
      daysPerWeek: '',
      weeksPerYear: '',
      additionalWeekly: '',
      fuelEfficiency: '',
      fuelPrice: '',
      currentOdometer: '',
      projectionYears: '',
      showFuelCost: false,
      showProjection: false,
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
        'Miles per Year Calculator | Omega Calculators',
        '',
        `My estimated annual driving distance is ${fmt(result!.annualMiles)} miles (${fmt(result!.annualKilometers)} km).`,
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
            Miles per Year
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Period · distance · annual estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MilesPerYearForm input={input} errors={errors} onChange={commit} />
        <MilesPerYearResults result={result} />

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
