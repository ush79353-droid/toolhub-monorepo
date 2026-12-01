'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BoatSpeedForm } from './BoatSpeedForm';
import { BoatSpeedResults } from './BoatSpeedResults';
import {
  createEmptyInput,
  createExampleInput,
  type BoatSpeedFieldErrors,
  type BoatSpeedInput,
  type BoatSpeedResult,
} from './types';
import { validateBoatSpeedInputs } from './validation';

function inputsEqual(a: BoatSpeedInput, b: BoatSpeedInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BoatSpeedCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<BoatSpeedInput>(() => initial);
  const [input, setInput] = React.useState<BoatSpeedInput>(() => initial);
  const [errors, setErrors] = React.useState<BoatSpeedFieldErrors>({});
  const [result, setResult] = React.useState<BoatSpeedResult | null>(() =>
    validateBoatSpeedInputs(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BoatSpeedInput) => {
    const validation = validateBoatSpeedInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateBoatSpeedInputs(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Boat Speed Calculator – Crouch\'s Formula',
        '',
        `Mode: ${result!.mode}`,
        `Boat type: ${result!.boatTypeLabel}`,
        `Crouch constant: ${result!.crouchConstant}`,
        `Shaft horsepower: ${result!.horsepowerHp.toFixed(2)} hp`,
        `Displacement: ${result!.displacementLb.toFixed(2)} lb`,
        `Speed: ${result!.speedMph.toFixed(2)} mph`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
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
            Boat Speed Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            S = C × √(P / D) — Crouch&apos;s formula
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BoatSpeedForm
          input={input}
          errors={errors}
          onChange={commit}
          onLoadExample={() => commit(createExampleInput())}
        />
        <BoatSpeedResults result={result} />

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
