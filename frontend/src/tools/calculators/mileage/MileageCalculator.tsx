'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { selectRoute, swapLocations } from './calculation';
import { MileageForm } from './MileageForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  createBlankInput,
  createDefaultInput,
  type MileageFieldErrors,
  type MileageInput,
  type MileageResult,
} from './types';
import { toRouteRequestBody, validateLocations } from './validation';

export function MileageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<MileageInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<MileageFieldErrors>({});
  const [result, setResult] = React.useState<MileageResult | null>(null);
  const [loading, setLoading] = React.useState(false);
  const inflight = React.useRef(false);

  const handleCalculate = async () => {
    if (inflight.current) return;
    const nextErrors = validateLocations(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }

    inflight.current = true;
    setLoading(true);
    setErrors({});
    try {
      const res = await fetch('/api/mileage/route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toRouteRequestBody(input)),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        field?: 'from' | 'to';
        result?: MileageResult;
      };
      if (!data.ok || !data.result) {
        const fieldErrors: MileageFieldErrors = {};
        if (data.field === 'from') fieldErrors.from = data.error;
        else if (data.field === 'to') fieldErrors.to = data.error;
        else fieldErrors.form = data.error || 'Unable to calculate mileage.';
        setErrors(fieldErrors);
        setResult(null);
        return;
      }
      setResult(data.result);
      setInput((prev) => ({
        ...prev,
        fromQuery: data.result!.fromLabel,
        toQuery: data.result!.toLabel,
        fromPlace: {
          id: `from-${data.result!.from.lat},${data.result!.from.lon}`,
          label: data.result!.fromLabel,
          lat: data.result!.from.lat,
          lon: data.result!.from.lon,
        },
        toPlace: {
          id: `to-${data.result!.to.lat},${data.result!.to.lon}`,
          label: data.result!.toLabel,
          lat: data.result!.to.lat,
          lon: data.result!.to.lon,
        },
      }));
      window.requestAnimationFrame(() => {
        document
          .getElementById('mileage-results')
          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } catch {
      setErrors({
        form: 'Network error while calculating the route. Try again.',
      });
      setResult(null);
    } finally {
      inflight.current = false;
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInput(createBlankInput());
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    setInput(createDefaultInput());
    setErrors({});
    setResult(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result?.summaryText
    ? `${result.summaryText}\n${pageUrl}`
    : metadata.title;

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
            Mileage Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            {GUIDANCE_NOTE}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MileageForm
          input={input}
          errors={errors}
          result={result}
          loading={loading}
          onChange={(next) => {
            setInput(next);
            if (result) setResult(null);
          }}
          onSwap={() => {
            setInput(swapLocations(input));
            setResult(null);
            setErrors({});
          }}
          onCalculate={() => {
            void handleCalculate();
          }}
          onClear={handleClear}
          onSelectRoute={(index) => {
            if (!result) return;
            setResult(selectRoute(result, index));
          }}
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={result?.summaryText ?? summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
