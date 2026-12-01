'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { LevothyroxineDosageForm } from './LevothyroxineDosageForm';
import { LevothyroxineDosageResults } from './LevothyroxineDosageResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type LevothyroxineDosageFieldErrors,
  type LevothyroxineDosageInput,
  type LevothyroxineDosageResult,
} from './types';
import { validateLevothyroxineDosageInput } from './validation';

function shareText(
  pageUrl: string,
  doseMcgPerDay: number | null | undefined,
): string {
  const lines = [
    'Levothyroxine Dosage Calculator | Omega Calculators',
    '',
    'Educational teaching estimate or eligibility status — not a prescription.',
  ];
  if (doseMcgPerDay != null) {
    lines.push(`Educational teaching estimate: ${doseMcgPerDay} mcg/day`);
  }
  lines.push(pageUrl);
  return lines.join('\n');
}

export function LevothyroxineDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] = React.useState<LevothyroxineDosageFieldErrors>(
    {},
  );
  const [result, setResult] = React.useState<LevothyroxineDosageResult | null>(
    () => validateLevothyroxineDosageInput(defaults).result,
  );
  const [personalOpen, setPersonalOpen] = React.useState(true);
  const [healthOpen, setHealthOpen] = React.useState(true);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LevothyroxineDosageInput) => {
    const validation = validateLevothyroxineDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateLevothyroxineDosageInput(fresh).result);
    setPersonalOpen(true);
    setHealthOpen(true);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateLevothyroxineDosageInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = shareText(pageUrl, result?.doseMcgPerDay);

  const handleCopy = async () => {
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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Devine IBW + FDA 1.6 mcg/kg teaching — gated outside healthy-adult branch.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LevothyroxineDosageForm
          input={input}
          errors={errors}
          personalOpen={personalOpen}
          healthOpen={healthOpen}
          onTogglePersonal={() => setPersonalOpen((v) => !v)}
          onToggleHealth={() => setHealthOpen((v) => !v)}
          onChange={apply}
        />
        <LevothyroxineDosageResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Levothyroxine Dosage Calculator | Omega Calculators"
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}

export default LevothyroxineDosageCalculator;
