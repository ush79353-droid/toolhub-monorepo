'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  ARCH_TYPE_LABELS,
  GEOMETRY_LABELS,
} from './types';
import {
  formatDiameter,
  formatLength,
  formatMoney,
} from './calculation';
import { BalloonArchForm } from './BalloonArchForm';
import { BalloonArchResults } from './BalloonArchResults';
import {
  createBlankInput,
  createEmptyInput,
  type BalloonArchFieldErrors,
  type BalloonArchInput,
  type BalloonArchResult,
} from './types';
import { validateBalloonArchInputs } from './validation';

function inputsEqual(a: BalloonArchInput, b: BalloonArchInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BalloonArchCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBalloonArchInputs(initial);
  const [baseline, setBaseline] = React.useState<BalloonArchInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BalloonArchInput>(() => initial);
  const [errors, setErrors] = React.useState<BalloonArchFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BalloonArchResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BalloonArchInput) => {
    const validation = validateBalloonArchInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBalloonArchInputs(fresh);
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
  const shareable = result != null;

  const summary = shareable
    ? [
        'Balloon Arch Calculator | Omega Calculators',
        '',
        `Size: H ${formatLength(result!.heightMeters, result!.dimUnit)} × W ${formatLength(result!.widthMeters, result!.dimUnit)}`,
        `Geometry: ${GEOMETRY_LABELS[result!.geometry]}`,
        `Type: ${ARCH_TYPE_LABELS[result!.archType]}`,
        `Arch length ≈ ${formatLength(result!.archLengthMeters, result!.dimUnit, 3)}`,
        `Diameter: ${formatDiameter(result!.balloonDiameterMeters, result!.diameterUnit)}`,
        `Base ${result!.baseBalloons} + extras ${result!.extraBalloons} = ${result!.recommendedBalloons} balloons`,
        `Balloon cost: ${formatMoney(result!.balloonCost, result!.currency)}`,
        result!.materialsCost > 0
          ? `Materials: ${formatMoney(result!.materialsCost, result!.currency)} · Project: ${formatMoney(result!.totalProjectCost, result!.currency)}`
          : '',
        '',
        'Estimate only — technique and inflation affect real counts.',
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
            Balloon Arch Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Length · quantity · cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BalloonArchForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <BalloonArchResults result={result} />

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
