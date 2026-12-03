'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { BatteryChargeTimeForm } from './BatteryChargeTimeForm';
import {
  createBlankInput,
  createEmptyInput,
  type BatteryChargeTimeFieldErrors,
  type BatteryChargeTimeInput,
  type BatteryChargeTimeResult,
} from './types';
import { evaluateBatteryChargeTime } from './validation';

function inputsEqual(
  a: BatteryChargeTimeInput,
  b: BatteryChargeTimeInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BatteryChargeTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateBatteryChargeTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<BatteryChargeTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<BatteryChargeTimeResult | null>(
    () => initialEval.result
  );

  const commit = (next: BatteryChargeTimeInput) => {
    const evaluation = evaluateBatteryChargeTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateBatteryChargeTime(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateBatteryChargeTime(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          {
            batteryCapacity: input.batteryCapacity,
            capacityUnit: input.capacityUnit,
            chargingCurrent: input.chargingCurrent,
            currentUnit: input.currentUnit,
            stateOfCharge: input.stateOfCharge,
            batteryType: input.batteryType,
          },
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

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
          <h2 className="text-[15px] font-semibold text-accent">
            Battery Charge Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Capacity · current · SOC · chemistry
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BatteryChargeTimeForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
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
