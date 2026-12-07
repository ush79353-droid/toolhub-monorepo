'use client';

import {
  CALC_MODES,
  GUIDANCE_NOTE,
  PRECISION_OPTIONS,
  SERIES_FAMILIES,
  type CalcMode,
  type HarmonicSeriesFieldErrors,
  type HarmonicSeriesInput,
  type HarmonicSeriesResult,
  type PrecisionOption,
  type SeriesFamily,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: HarmonicSeriesInput;
  errors: HarmonicSeriesFieldErrors;
  result: HarmonicSeriesResult | null;
  onChange: (next: HarmonicSeriesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HarmonicSeriesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<HarmonicSeriesInput>) => {
    onChange({ ...input, ...partial });
  };

  const showStartCount =
    input.calcMode === 'partial' ||
    input.calcMode === 'generalized' ||
    input.calcMode === 'alternating';
  const showN =
    input.calcMode === 'harmonic-number' || input.calcMode === 'term';
  const showFamily = input.calcMode === 'partial' || input.calcMode === 'term';
  const showExponent =
    input.calcMode === 'generalized' ||
    (showFamily && input.seriesFamily === 'generalized');

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          What would you like to calculate?
        </h3>
        <select
          id="hs-mode"
          className={selectClass}
          value={input.calcMode}
          onChange={(e) => {
            const calcMode = e.target.value as CalcMode;
            const next: Partial<HarmonicSeriesInput> = { calcMode };
            if (calcMode === 'generalized') next.seriesFamily = 'generalized';
            if (calcMode === 'alternating') next.seriesFamily = 'alternating';
            if (calcMode === 'harmonic-number') next.seriesFamily = 'standard';
            patch(next);
          }}
        >
          {CALC_MODES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {showStartCount ? (
        <div className={`${sectionClass} space-y-3`}>
          <div>
            <label className={labelClass} htmlFor="hs-start">
              Starting term
            </label>
            <input
              id="hs-start"
              className={inputClass}
              inputMode="numeric"
              value={input.startTerm}
              onChange={(e) => patch({ startTerm: e.target.value })}
              aria-invalid={Boolean(errors.startTerm)}
            />
            <FieldError message={errors.startTerm} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hs-count">
              Number of terms
            </label>
            <input
              id="hs-count"
              className={inputClass}
              inputMode="numeric"
              value={input.termCount}
              onChange={(e) => patch({ termCount: e.target.value })}
              aria-invalid={Boolean(errors.termCount)}
            />
            <FieldError message={errors.termCount} />
            {result ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Ending index k = {result.end}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {showN ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="hs-n">
            {input.calcMode === 'term' ? 'Term index n' : 'Harmonic number n'}
          </label>
          <input
            id="hs-n"
            className={inputClass}
            inputMode="numeric"
            value={input.n}
            onChange={(e) => patch({ n: e.target.value })}
            aria-invalid={Boolean(errors.n)}
          />
          <FieldError message={errors.n} />
        </div>
      ) : null}

      {showFamily ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="hs-family">
            Series type
          </label>
          <select
            id="hs-family"
            className={selectClass}
            value={input.seriesFamily}
            onChange={(e) =>
              patch({ seriesFamily: e.target.value as SeriesFamily })
            }
          >
            {SERIES_FAMILIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {showExponent ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="hs-p">
            Exponent (p)
          </label>
          <input
            id="hs-p"
            className={inputClass}
            inputMode="decimal"
            value={input.exponent}
            onChange={(e) => patch({ exponent: e.target.value })}
            aria-invalid={Boolean(errors.exponent)}
          />
          <FieldError message={errors.exponent} />
        </div>
      ) : null}

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="hs-prec">
          Decimal precision
        </label>
        <select
          id="hs-prec"
          className={selectClass}
          value={input.precision}
          onChange={(e) =>
            patch({ precision: Number(e.target.value) as PrecisionOption })
          }
        >
          {PRECISION_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p} decimal places
            </option>
          ))}
        </select>
      </div>

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Partial sum
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {result.sumLabel}
            </p>
            {result.usedApproximation ? (
              <p className="mt-1 text-xs text-amber-800">
                {result.approximationNote}
              </p>
            ) : null}
          </div>
          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Series</dt>
              <dd className="font-medium text-accent">
                {result.seriesFamilyLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Terms</dt>
              <dd className="font-medium text-accent">
                k = {result.start}…{result.end} ({result.termCount})
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">First term</dt>
              <dd className="font-mono text-accent">{result.firstTermLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Last term</dt>
              <dd className="font-mono text-accent">{result.lastTermLabel}</dd>
            </div>
            {result.exponent != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">Exponent p</dt>
                <dd className="font-medium text-accent">{result.exponent}</dd>
              </div>
            ) : null}
            <div className="sm:col-span-2">
              <dt className="text-xs text-muted-foreground">
                Infinite series (classification)
              </dt>
              <dd className="font-medium text-accent">
                {result.convergenceLabel}
              </dd>
              {result.infiniteLimitLabel ? (
                <p className="text-xs text-muted-foreground">
                  {result.infiniteLimitLabel}
                </p>
              ) : null}
            </div>
          </dl>
          <div>
            <p className="text-xs text-muted-foreground">Formula</p>
            <p className="mt-1 font-mono text-xs text-accent">
              {result.formulaLatex}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Expansion</p>
            <p className="mt-1 break-words font-mono text-xs text-accent">
              {result.expansion}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation}
          </p>

          {result.table.length > 0 ? (
            <div>
              <p className="mb-2 text-xs font-medium text-accent">
                Harmonic / partial table
              </p>
              <div className="max-h-48 overflow-auto rounded-lg border border-border bg-white">
                <table className="min-w-full text-left text-xs">
                  <thead className="sticky top-0 bg-muted/80">
                    <tr>
                      <th className="px-2 py-1.5 font-medium">n</th>
                      <th className="px-2 py-1.5 font-medium">Term</th>
                      <th className="px-2 py-1.5 font-medium">Partial</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.table.map((row) => (
                      <tr key={row.index} className="border-t border-border/60">
                        <td className="px-2 py-1 tabular-nums">{row.index}</td>
                        <td className="px-2 py-1 font-mono tabular-nums">
                          {row.term.toFixed(Math.min(input.precision, 8))}
                        </td>
                        <td className="px-2 py-1 font-mono tabular-nums">
                          {row.partial.toFixed(Math.min(input.precision, 8))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
