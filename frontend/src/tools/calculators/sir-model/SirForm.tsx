'use client';

import { DISEASE_PRESETS } from './calculation';
import type {
  ChartSeries,
  DiseasePreset,
  SirFieldErrors,
  SirInput,
  SirResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface FormProps {
  input: SirInput;
  errors: SirFieldErrors;
  result: SirResult | null;
  onChange: (input: SirInput) => void;
}

function SirChart({ result, series }: { result: SirResult; series: ChartSeries }) {
  const w = 320;
  const h = 160;
  const pad = 8;
  const maxY = Math.max(
    ...result.points.map((p) => Math.max(p.S, p.I, p.R)),
    1,
  );
  const maxX = Math.max(...result.points.map((p) => p.day), 1);
  const x = (day: number) => pad + (day / maxX) * (w - 2 * pad);
  const y = (v: number) => h - pad - (v / maxY) * (h - 2 * pad);

  const path = (key: 'S' | 'I' | 'R') =>
    result.points
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.day)},${y(p[key])}`)
      .join(' ');

  const showS = series === 'all' || series === 'susceptible';
  const showI = series === 'all' || series === 'infected';
  const showR = series === 'all' || series === 'recovered';

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="mt-2 w-full rounded-lg border border-border bg-white"
      role="img"
      aria-label="SIR time series chart"
    >
      {showS ? (
        <path d={path('S')} fill="none" stroke="#3b82f6" strokeWidth="2" />
      ) : null}
      {showI ? (
        <path d={path('I')} fill="none" stroke="#ef4444" strokeWidth="2" />
      ) : null}
      {showR ? (
        <path d={path('R')} fill="none" stroke="#eab308" strokeWidth="2" />
      ) : null}
    </svg>
  );
}

export function SirForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<SirInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational closed SIR simulation. Not an outbreak forecast.
      </p>

      <section className={sectionClass} aria-label="Population">
        <h3 className="text-sm font-semibold text-accent">
          Population (Initial values)
        </h3>
        <div>
          <label className={labelClass} htmlFor="sir-n">
            Total population
          </label>
          <input
            id="sir-n"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.populationRaw}
            onChange={(e) => set({ populationRaw: e.target.value })}
          />
          {errors.populationRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.populationRaw}
            </p>
          ) : null}
        </div>
        {(
          [
            ['susceptiblePercentRaw', 'Susceptible', 'sir-s'],
            ['infectedPercentRaw', 'Infected', 'sir-i'],
            ['recoveredPercentRaw', 'Recovered (immune)', 'sir-r'],
          ] as const
        ).map(([key, label, id]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={id}>
              {label}
            </label>
            <div className="relative">
              <input
                id={id}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={input[key]}
                onChange={(e) => set({ [key]: e.target.value })}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                %
              </span>
            </div>
            {errors[key] ? (
              <p className="mt-1 text-xs text-destructive">{errors[key]}</p>
            ) : null}
          </div>
        ))}
        {errors.compartments ? (
          <p className="text-xs text-destructive">{errors.compartments}</p>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Infection">
        <div>
          <label className={labelClass} htmlFor="sir-disease">
            Infection type
          </label>
          <select
            id="sir-disease"
            className={selectClass}
            value={input.disease}
            onChange={(e) =>
              set({ disease: e.target.value as DiseasePreset })
            }
          >
            {(Object.keys(DISEASE_PRESETS) as DiseasePreset[]).map((k) => (
              <option key={k} value={k}>
                {DISEASE_PRESETS[k].label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <label className={labelClass} htmlFor="sir-days">
            Time to simulate
          </label>
          <div className="relative">
            <input
              id="sir-days"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.daysRaw}
              onChange={(e) => set({ daysRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              days
            </span>
          </div>
          {errors.daysRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.daysRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="sir-series">
            Show in chart…
          </label>
          <select
            id="sir-series"
            className={selectClass}
            value={input.chartSeries}
            onChange={(e) =>
              set({ chartSeries: e.target.value as ChartSeries })
            }
          >
            <option value="all">Susceptible/Infected/Recovered</option>
            <option value="susceptible">Susceptible</option>
            <option value="infected">Infected</option>
            <option value="recovered">Recovered</option>
          </select>
        </div>
        {result ? (
          <>
            <SirChart result={result} series={input.chartSeries} />
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-blue-500" /> Susceptible
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-red-500" /> Infected
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-yellow-500" /> Recovered
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {result.diseaseLabel}: β={result.beta.toFixed(3)}/d, γ=
              {result.gamma.toFixed(3)}/d, R₀={result.r0}. Peak infected ≈{' '}
              {result.peakInfected} at day {result.peakDay}.
            </p>
          </>
        ) : null}
      </section>
    </form>
  );
}
