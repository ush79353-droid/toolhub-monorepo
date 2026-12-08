'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { HeatIndexForm } from './HeatIndexForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type DewPointModeInput,
  type HeatIndexFieldErrors,
  type HeatIndexInput,
  type HeatIndexResult,
  type HumidityModeInput,
} from './types';
import {
  clearDewPointMode,
  clearHeatIndexCalculator,
  clearHumidityMode,
  evaluateDewPointMode,
  evaluateHumidityMode,
  resetHeatIndexCalculator,
} from './validation';

function inputsEqual(a: HeatIndexInput, b: HeatIndexInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HeatIndexCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialHum = evaluateHumidityMode(initial.humidity);
  const initialDew = evaluateDewPointMode(initial.dewPoint);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [humErrors, setHumErrors] = React.useState<HeatIndexFieldErrors>(
    () => initialHum.errors,
  );
  const [dewErrors, setDewErrors] = React.useState<HeatIndexFieldErrors>(
    () => initialDew.errors,
  );
  const [humResult, setHumResult] = React.useState<HeatIndexResult | null>(
    () => initialHum.result,
  );
  const [dewResult, setDewResult] = React.useState<HeatIndexResult | null>(
    () => initialDew.result,
  );

  const commit = (next: HeatIndexInput) => {
    const hum = evaluateHumidityMode(next.humidity);
    const dew = evaluateDewPointMode(next.dewPoint);
    setInput(next);
    setHumErrors(hum.errors);
    setDewErrors(dew.errors);
    setHumResult(hum.result);
    setDewResult(dew.result);
  };

  const handleReload = () => {
    const fresh = resetHeatIndexCalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClearAll = () => {
    const blank = clearHeatIndexCalculator();
    setBaseline(blank);
    commit(blank);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summaryParts: string[] = [];
  if (humResult) summaryParts.push(formatResultSummary(humResult, pageUrl));
  if (dewResult) summaryParts.push(formatResultSummary(dewResult, pageUrl));
  const summary =
    summaryParts.length > 0
      ? summaryParts.join('\n\n')
      : `${metadata.title}\n${pageUrl}`;
  const copyText =
    [humResult?.summaryText, dewResult?.summaryText]
      .filter(Boolean)
      .join(' · ') || summary;

  const dirty = !inputsEqual(input, baseline);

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
            Heat Index Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Feels-like · humidity or dew point
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <HeatIndexForm
          humidity={input.humidity}
          dewPoint={input.dewPoint}
          humErrors={humErrors}
          dewErrors={dewErrors}
          humResult={humResult}
          dewResult={dewResult}
          onHumidityChange={(humidity: HumidityModeInput) =>
            commit({ ...input, humidity })
          }
          onDewPointChange={(dewPoint: DewPointModeInput) =>
            commit({ ...input, dewPoint })
          }
          onClearHumidity={() => commit(clearHumidityMode(input))}
          onClearDewPoint={() => commit(clearDewPointMode(input))}
        />
        {(humResult || dewResult) ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={copyText}
          onReload={handleReload}
          onClear={handleClearAll}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
