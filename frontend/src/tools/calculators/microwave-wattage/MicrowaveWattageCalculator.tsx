'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { MicrowaveWattageForm } from './MicrowaveWattageForm';
import { MicrowaveWattageResults } from './MicrowaveWattageResults';
import {
  convertSecondsToMinutes,
  formatMmSs,
  formatResultSummary,
  roundCookingSeconds,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  type MicrowaveFieldErrors,
  type MicrowaveWattageInput,
  type MicrowaveWattageResult,
  type WattagePreset,
} from './types';
import { evaluateMicrowaveWattage } from './validation';

function inputsEqual(
  a: MicrowaveWattageInput,
  b: MicrowaveWattageInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function presetOrCustom(watts: number): {
  preset: WattagePreset;
  custom: string;
} {
  const key = String(watts) as WattagePreset;
  const known = [
    '500',
    '600',
    '700',
    '750',
    '800',
    '850',
    '900',
    '1000',
    '1100',
    '1200',
    '1300',
    '1500',
  ] as const;
  if ((known as readonly string[]).includes(key)) {
    return { preset: key, custom: '' };
  }
  return { preset: 'custom', custom: String(Math.round(watts)) };
}

export function MicrowaveWattageConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateMicrowaveWattage(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MicrowaveFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<MicrowaveWattageResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: MicrowaveWattageInput) => {
    const evaluation = evaluateMicrowaveWattage(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateMicrowaveWattage(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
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

  const handleSwap = () => {
    if (!result || input.mode !== 'convert-time') return;
    const b = result.breakdown;
    const newOriginal = presetOrCustom(b.targetWattage);
    const newTarget = presetOrCustom(b.originalWattage);
    const rounded = roundCookingSeconds(b.adjustedTimeSeconds);
    const parts = convertSecondsToMinutes(rounded);
    const next: MicrowaveWattageInput = {
      ...input,
      originalPreset: newOriginal.preset,
      originalCustom: newOriginal.custom,
      targetPreset: newTarget.preset,
      targetCustom: newTarget.custom,
      minutes: String(parts.hours * 60 + parts.minutes),
      seconds: String(parts.seconds),
      totalSeconds: String(rounded),
      decimalMinutes: String(rounded / 60),
      mmss: formatMmSs(rounded),
    };
    commit(next);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? formatResultSummary(
        result!,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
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
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Microwave Wattage Converter
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Label watts · your watts · adjusted time
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MicrowaveWattageForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          onSwap={handleSwap}
        />
        <MicrowaveWattageResults result={result} />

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
