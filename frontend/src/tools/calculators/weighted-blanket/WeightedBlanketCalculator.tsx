'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatKg, formatLb, fmt } from './calculation';
import { WeightedBlanketForm } from './WeightedBlanketForm';
import { WeightedBlanketResults } from './WeightedBlanketResults';
import {
  MODE_LABELS,
  createBlankInput,
  createEmptyInput,
  type WeightedBlanketFieldErrors,
  type WeightedBlanketInput,
  type WeightedBlanketResult,
} from './types';
import { validateWeightedBlanketInputs } from './validation';

function inputsEqual(
  a: WeightedBlanketInput,
  b: WeightedBlanketInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function WeightedBlanketCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateWeightedBlanketInputs(initial);
  const [baseline, setBaseline] = React.useState<WeightedBlanketInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<WeightedBlanketInput>(() => initial);
  const [errors, setErrors] = React.useState<WeightedBlanketFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<WeightedBlanketResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    preference: true,
    chart: false,
    safety: false,
  });

  const commit = (next: WeightedBlanketInput) => {
    const validation = validateWeightedBlanketInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateWeightedBlanketInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ preference: true, chart: false, safety: false });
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
        'Weighted Blanket Calculator | Omega Calculators',
        '',
        `Mode: ${MODE_LABELS[result!.mode]}`,
        result!.mode === 'couple'
          ? `Weights: ${formatKg(result!.person1Kg)} + ${result!.person2Kg != null ? formatKg(result!.person2Kg) : '—'} (combined ${formatKg(result!.totalBodyWeightKg)})`
          : `Body weight: ${formatKg(result!.person1Kg)}`,
        `Preference: ${fmt(result!.preferencePercent, 1)}%`,
        result!.safetyBlocked
          ? 'Estimate blocked — see safety guidance'
          : `Estimate: ${formatKg(result!.estimatedBlanketWeightKg, 1)} (≈ ${formatLb(result!.estimatedBlanketWeightKg)})`,
        result!.closest && !result!.safetyBlocked
          ? `Closest retail: ${result!.closest.label}`
          : '',
        '',
        'Shopping guideline only — not medical advice. Remove independently; never use on infants.',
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
            Weighted Blanket Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Body weight · preference % · retail sizes
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WeightedBlanketForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <WeightedBlanketResults result={result} />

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
