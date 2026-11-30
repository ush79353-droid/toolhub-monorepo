'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BrexitForm } from './BrexitForm';
import { BrexitResults } from './BrexitResults';
import {
  createDefaultInput,
  createEmptyInput,
  type BrexitFieldErrors,
  type BrexitInput,
  type BrexitResult,
} from './types';
import { validateBrexitInput } from './validation';

function inputsEqual(a: BrexitInput, b: BrexitInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function toDatetimeLocalValue(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function BrexitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = React.useMemo(() => createDefaultInput(new Date()), []);
  const [baseline, setBaseline] = React.useState<BrexitInput>(() => initial);
  const [input, setInput] = React.useState<BrexitInput>(() => initial);
  const [nowMs, setNowMs] = React.useState(() => Date.now());
  const [errors, setErrors] = React.useState<BrexitFieldErrors>({});
  const [result, setResult] = React.useState<BrexitResult | null>(() =>
    validateBrexitInput(initial, { nowMs: Date.now() }).result
  );
  const [shared, setShared] = React.useState(false);

  // Live tick once per second when following the clock (or for live tick add-on).
  React.useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      setNowMs(now);
      setInput((prev) =>
        prev.tillFollowsNow
          ? { ...prev, tillIsoLocal: toDatetimeLocalValue(new Date(now)) }
          : prev
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const recompute = React.useCallback(
    (next: BrexitInput, clockMs: number) => {
      const validation = validateBrexitInput(next, { nowMs: clockMs });
      setInput(next);
      setErrors(validation.errors);
      setResult(validation.result);
    },
    []
  );

  React.useEffect(() => {
    const validation = validateBrexitInput(input, { nowMs });
    setErrors(validation.errors);
    setResult(validation.result);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- clock tick only
  }, [nowMs]);

  const apply = (next: BrexitInput) => {
    recompute(next, nowMs);
  };

  const handleReload = () => {
    const fresh = createDefaultInput(new Date());
    setBaseline(fresh);
    setNowMs(Date.now());
    recompute(fresh, Date.now());
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Cost so far: ${result!.formattedCostSoFar}`,
        `Current weekly rate: ${result!.formattedCurrentWeekly}`,
        `Government spending add-on: ${result!.formattedGovernmentSpending}`,
        '',
        result!.explanation,
        '',
        result!.sourceSummary,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Illustrative Brexit cost and opportunity comparisons (GBP).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BrexitForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <BrexitResults result={result} />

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
