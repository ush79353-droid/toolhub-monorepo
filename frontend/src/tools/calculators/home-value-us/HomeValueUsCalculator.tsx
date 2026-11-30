'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  fetchHomeValueBundle,
  fetchHomeValueMetros,
} from '@/server/home-value/actions';
import { HomeValueUsForm } from './HomeValueUsForm';
import { HomeValueUsResults } from './HomeValueUsResults';
import {
  createDefaultInput,
  type HomeValueMetroOption,
  type HomeValueUsFieldErrors,
  type HomeValueUsInput,
  type HomeValueUsResult,
  type IndexSeriesSnapshot,
  periodLabel,
} from './types';
import { validateHomeValueUsInput } from './validation';

function inputsEqual(a: HomeValueUsInput, b: HomeValueUsInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HomeValueUsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<HomeValueUsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<HomeValueUsInput>(() => defaults);
  const [errors, setErrors] = React.useState<HomeValueUsFieldErrors>({});
  const [result, setResult] = React.useState<HomeValueUsResult | null>(null);
  const [metros, setMetros] = React.useState<HomeValueMetroOption[]>([]);
  const [homeIndex, setHomeIndex] = React.useState<IndexSeriesSnapshot | null>(
    null
  );
  const [cpi, setCpi] = React.useState<IndexSeriesSnapshot | null>(null);
  const [loadingData, setLoadingData] = React.useState(false);
  const [dataError, setDataError] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);
  const [metroLabel, setMetroLabel] = React.useState('FL - Miami');
  const requestSeq = React.useRef(0);
  const activeMetro = React.useRef(input.metroId);

  React.useEffect(() => {
    let cancelled = false;
    void (async () => {
      const metrosRes = await fetchHomeValueMetros();
      if (cancelled) return;
      if (!metrosRes.ok) {
        setDataError(metrosRes.message);
        return;
      }
      setMetros(metrosRes.data.metros);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const recompute = React.useCallback(
    (
      next: HomeValueUsInput,
      nextHome: IndexSeriesSnapshot | null,
      nextCpi: IndexSeriesSnapshot | null,
      label: string
    ) => {
      const validation = validateHomeValueUsInput(
        next,
        nextHome,
        nextCpi,
        label
      );
      setInput(next);
      setErrors(validation.errors);
      setResult(validation.result);
    },
    []
  );

  const loadBundle = React.useCallback(
    async (metroId: string, currentInput: HomeValueUsInput) => {
      const seq = ++requestSeq.current;
      activeMetro.current = metroId;
      setLoadingData(true);
      setDataError(null);
      setHomeIndex(null);
      setCpi(null);
      setResult(null);

      const bundle = await fetchHomeValueBundle(metroId);
      // Ignore stale responses from a previously selected metro
      if (seq !== requestSeq.current || activeMetro.current !== metroId) {
        return;
      }
      setLoadingData(false);
      if (!bundle.ok) {
        setDataError(bundle.message);
        setHomeIndex(null);
        setCpi(null);
        recompute(currentInput, null, null, metroLabel);
        return;
      }
      const label = bundle.data.metro.label;
      setMetroLabel(label);
      setHomeIndex(bundle.data.homePriceIndex);
      setCpi(bundle.data.cpi);
      recompute(
        currentInput,
        bundle.data.homePriceIndex,
        bundle.data.cpi,
        label
      );
    },
    [metroLabel, recompute]
  );

  React.useEffect(() => {
    if (!input.metroId) return;
    void loadBundle(input.metroId, input);
    // Only reload when metro changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input.metroId]);

  const handleChange = (next: HomeValueUsInput) => {
    if (next.metroId !== input.metroId) {
      setInput(next);
      setResult(null);
      setErrors({});
      return;
    }
    recompute(next, homeIndex, cpi, metroLabel);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setInput(fresh);
    setErrors({});
    setResult(null);
    setDataError(null);
    setShared(false);
    setMetroLabel('FL - Miami');
    void loadBundle(fresh.metroId, fresh);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Metro: ${result.metroLabel}`,
        `Purchase: ${periodLabel(result.purchasePeriod)} · ${result.formattedPurchasePrice}`,
        `Valuation: ${periodLabel(result.valuationPeriod)} · ${result.formattedEstimatedValue}`,
        `Nominal change: ${result.formattedNominalDollar}${
          result.formattedNominalPercent
            ? ` (${result.formattedNominalPercent})`
            : ''
        }`,
        result.formattedRealPercent
          ? `Real change: ${result.formattedRealDollar} (${result.formattedRealPercent})`
          : 'Real change: unavailable',
        `Source: ${result.homeIndexSource} (${result.homeIndexFredId})`,
        'Index-based estimate; not an appraisal.',
      ].join('\n')
    : '';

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
            Estimate US home value changes with Case-Shiller metro indices and
            CPI inflation adjustment.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HomeValueUsForm
          input={input}
          errors={errors}
          metros={metros}
          homeIndex={homeIndex}
          loadingData={loadingData}
          dataError={dataError}
          onChange={handleChange}
        />

        <HomeValueUsResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
