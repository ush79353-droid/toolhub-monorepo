'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { CollegeCostForm } from './CollegeCostForm';
import {
  createDefaultInput,
  createExampleInput,
  type CollegeCostFieldErrors,
  type CollegeCostInput,
  type CollegeCostResult,
} from './types';
import { validateCollegeCostInput } from './validation';

export function CollegeCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<CollegeCostInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<CollegeCostFieldErrors>({});
  const [result, setResult] = React.useState<CollegeCostResult | null>(null);

  const handleCalculate = () => {
    const validation = validateCollegeCostInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    setInput({
      ...createDefaultInput(),
      currency: input.currency,
    });
    setErrors({});
    setResult(null);
  };

  const handleChange = (next: CollegeCostInput) => {
    setInput(next);
    setResult(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result ? formatResultSummary(metadata.title, input, result, pageUrl) : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Future college costs, savings target, and monthly contribution estimate
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CollegeCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onLoadExample={() => {
            const next = createExampleInput();
            setInput(next);
            const validation = validateCollegeCostInput(next);
            setErrors(validation.errors);
            setResult(validation.isValid ? validation.result : null);
          }}
        />

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[360px] text-left text-sm">
            <caption className="border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-medium text-accent">
              Reference: average annual U.S. college cost, including tuition, fee, and living cost
              for 2025–2026
            </caption>
            <thead className="bg-muted/60 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">College type</th>
                <th className="px-3 py-2 text-right font-medium">Annual cost</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-1.5">4-year private</td>
                <td className="px-3 py-1.5 text-right tabular-nums">$65,470</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-1.5">4-year public (in-state)</td>
                <td className="px-3 py-1.5 text-right tabular-nums">$30,990</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-1.5">4-year public (out-of-state)</td>
                <td className="px-3 py-1.5 text-right tabular-nums">$50,920</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-1.5">2-year public</td>
                <td className="px-3 py-1.5 text-right tabular-nums">$21,320</td>
              </tr>
            </tbody>
          </table>
          <p className="px-3 py-2 text-[11px] text-muted-foreground">
            Source: College Board. Costs are reference averages; actual college expenses vary by
            institution and student circumstances.{' '}
            <a
              href="https://research.collegeboard.org/trends/college-pricing"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              College Board Trends in College Pricing
            </a>
          </p>
        </div>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          copyText={summary}
          shareText={summary}
          onReload={handleClear}
          onClear={handleClear}
          clearDisabled={false}
        />

      </div>
    </section>
  );
}