'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BloodSugarForm } from './BloodSugarForm';
import { formatForInput, fromMgDl, toMgDl } from './calculation';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BloodSugarFieldErrors,
  type BloodSugarInput,
  type BloodSugarResult,
} from './types';
import { validateBloodSugarInput } from './validation';

export function BloodSugarConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<BloodSugarFieldErrors>({});
  const [result, setResult] = React.useState<BloodSugarResult | null>(null);

  const apply = (next: BloodSugarInput) => {
    let working = next;

    // Preserve physical amount when only a unit changes.
    if (next.glucoseUnit !== input.glucoseUnit && next.driver === input.driver) {
      const n = Number(input.glucoseValue.replace(/,/g, ''));
      if (Number.isFinite(n) && input.glucoseValue.trim() !== '') {
        const mg = toMgDl(n, input.glucoseUnit);
        working = {
          ...next,
          glucoseValue: formatForInput(fromMgDl(mg, next.glucoseUnit), next.glucoseUnit),
        };
      }
    }
    if (
      next.convertedUnit !== input.convertedUnit &&
      next.driver === input.driver
    ) {
      const n = Number(
        (working.convertedValue || input.convertedValue).replace(/,/g, '')
      );
      const raw = working.convertedValue || input.convertedValue;
      if (Number.isFinite(n) && raw.trim() !== '') {
        const mg = toMgDl(n, input.convertedUnit);
        working = {
          ...working,
          convertedValue: formatForInput(
            fromMgDl(mg, next.convertedUnit),
            next.convertedUnit
          ),
        };
      }
    }

    const validation = validateBloodSugarInput(working);
    setInput({ ...working, ...validation.synced });
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result
      ? `${result.formattedGlucose} ${result.glucoseUnit} = ${result.formattedConverted} ${result.convertedUnit}`
      : 'Blood sugar unit converter (URL only).',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Convert blood glucose between mg/dL and mmol/L.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BloodSugarForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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
