'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { FuelInjectorForm } from './FuelInjectorForm';
import { FuelInjectorResults } from './FuelInjectorResults';
import {
  createEmptyInput,
  type FuelInjectorFieldErrors,
  type FuelInjectorInput,
  type FuelInjectorResult,
} from './types';
import { validateFuelInjectorInputs } from './validation';

function inputsEqual(a: FuelInjectorInput, b: FuelInjectorInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FuelInjectorCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateFuelInjectorInputs(initial);
  const [baseline, setBaseline] = React.useState<FuelInjectorInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<FuelInjectorInput>(() => initial);
  const [errors, setErrors] = React.useState<FuelInjectorFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<FuelInjectorResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: FuelInjectorInput) => {
    const validation = validateFuelInjectorInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateFuelInjectorInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: FuelInjectorInput = {
      ...createEmptyInput(),
      engineHorsepower: '',
      targetHorsepower: '',
      numberOfCylinders: '',
      numberOfInjectors: '',
      fuelPressure: '',
      maxDutyCycle: '',
      bsfc: '',
      fuelDensity: '',
      existingInjectorFlow: '',
      bsfcManual: true,
      densityManual: true,
      injectorCountLockedToCylinders: false,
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
        'Fuel Injector Calculator | Omega Calculators',
        '',
        `HP used: ${fmt(result!.horsepowerUsed)} hp (${result!.horsepowerSource})`,
        `BSFC: ${fmt(result!.bsfcUsed, 3)} lb/(hp·hr)`,
        `Injectors: ${result!.injectorCount}`,
        `Max duty cycle: ${fmt(result!.dutyCycleDecimal * 100, 2)}%`,
        `Total fuel mass flow: ${fmt(result!.totalFuelMassFlowLbPerHour)} lb/hr`,
        `Required injector flow: ${result!.requiredFlowDisplay}`,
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
            Fuel Injector Sizing
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            IFR = (HP × BSFC) / (N × DC)
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FuelInjectorForm input={input} errors={errors} onChange={commit} />
        <FuelInjectorResults result={result} />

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
