'use client';

import * as React from 'react';
import { formatPopulation, formatYears } from './calculation';
import {
  PopulationOverTimeChart,
  PopulationProportionChart,
} from './PopulationCharts';
import {
  GUIDANCE_NOTE,
  SCENARIOS,
  createEmptyInput,
  type ScenarioId,
  type VampireApocalypseInput,
  type VampireApocalypseResult,
  type VampireFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: VampireApocalypseInput;
  errors: VampireFieldErrors;
  result: VampireApocalypseResult | null;
  onChange: (next: VampireApocalypseInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function StatRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/60 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function VampireApocalypseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [showAdvanced, setShowAdvanced] = React.useState(
    input.scenarioId === 'custom'
  );
  const [logScale, setLogScale] = React.useState(false);

  const applyScenario = (id: ScenarioId) => {
    const next = createEmptyInput(id);
    setShowAdvanced(id === 'custom');
    onChange(next);
  };

  const patch = (partial: Partial<VampireApocalypseInput>) => {
    onChange({
      ...input,
      scenarioId: 'custom',
      ...partial,
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <h3 className="text-sm font-semibold text-accent">
          Choose scenario or prepare custom scenario
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <label className={`${labelClass} mt-3`} htmlFor="va-scenario">
          Scenario
        </label>
        <select
          id="va-scenario"
          className={selectClass}
          value={input.scenarioId}
          onChange={(e) => applyScenario(e.target.value as ScenarioId)}
        >
          {SCENARIOS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {SCENARIOS.find((s) => s.id === input.scenarioId)?.description}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/20 px-3 py-2">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-medium text-accent"
          onClick={() => setShowAdvanced((v) => !v)}
          aria-expanded={showAdvanced}
        >
          Custom scenario parameters
          <span className="text-xs text-muted-foreground">
            {showAdvanced ? 'Hide' : 'Show'}
          </span>
        </button>
        {showAdvanced ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="va-h0">
                Initial human population
              </label>
              <input
                id="va-h0"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.H0}
                onChange={(e) => patch({ H0: e.target.value })}
                aria-invalid={Boolean(errors.H0)}
                autoComplete="off"
              />
              <FieldError message={errors.H0} />
            </div>
            <div>
              <label className={labelClass} htmlFor="va-v0">
                Initial vampire population
              </label>
              <input
                id="va-v0"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.V0}
                onChange={(e) => patch({ V0: e.target.value })}
                aria-invalid={Boolean(errors.V0)}
                autoComplete="off"
              />
              <FieldError message={errors.V0} />
            </div>
            <div>
              <label className={labelClass} htmlFor="va-rh">
                Human growth rate (%)
              </label>
              <input
                id="va-rh"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.humanGrowthPercent}
                onChange={(e) =>
                  patch({ humanGrowthPercent: e.target.value })
                }
                aria-invalid={Boolean(errors.humanGrowthPercent)}
                autoComplete="off"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Annual intrinsic growth (e.g. 1 = 1%/yr).
              </p>
              <FieldError message={errors.humanGrowthPercent} />
            </div>
            <div>
              <label className={labelClass} htmlFor="va-convert">
                Vampire conversion rate (%)
              </label>
              <input
                id="va-convert"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.convertPercent}
                onChange={(e) => patch({ convertPercent: e.target.value })}
                aria-invalid={Boolean(errors.convertPercent)}
                autoComplete="off"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Share of interactions that recruit vampires (b = a × convert).
              </p>
              <FieldError message={errors.convertPercent} />
            </div>
            <div>
              <label className={labelClass} htmlFor="va-a">
                Interaction coefficient a
              </label>
              <input
                id="va-a"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.interactionA}
                onChange={(e) => patch({ interactionA: e.target.value })}
                aria-invalid={Boolean(errors.interactionA)}
                autoComplete="off"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Attack/interaction strength (often tiny, e.g. 1e-9).
              </p>
              <FieldError message={errors.interactionA} />
            </div>
            <div>
              <label className={labelClass} htmlFor="va-d">
                Vampire mortality rate (%)
              </label>
              <input
                id="va-d"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.vampireMortalityPercent}
                onChange={(e) =>
                  patch({ vampireMortalityPercent: e.target.value })
                }
                aria-invalid={Boolean(errors.vampireMortalityPercent)}
                autoComplete="off"
              />
              <FieldError message={errors.vampireMortalityPercent} />
            </div>
            <div>
              <label className={labelClass} htmlFor="va-years">
                Simulation duration (years)
              </label>
              <input
                id="va-years"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.years}
                onChange={(e) => patch({ years: e.target.value })}
                aria-invalid={Boolean(errors.years)}
                autoComplete="off"
              />
              <FieldError message={errors.years} />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  checked={input.useCarryingCapacity}
                  onChange={(e) =>
                    patch({ useCarryingCapacity: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-border"
                />
                Use human carrying capacity K
              </label>
              {input.useCarryingCapacity ? (
                <div className="mt-2">
                  <label className={labelClass} htmlFor="va-k">
                    Carrying capacity K
                  </label>
                  <input
                    id="va-k"
                    type="text"
                    inputMode="decimal"
                    className={inputClass}
                    value={input.carryingCapacity}
                    onChange={(e) =>
                      patch({ carryingCapacity: e.target.value })
                    }
                    aria-invalid={Boolean(errors.carryingCapacity)}
                    autoComplete="off"
                  />
                  <FieldError message={errors.carryingCapacity} />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className={outClass} aria-live="polite">
        <h3 className="text-sm font-semibold text-accent">
          Changes in populations
        </h3>
        {result ? (
          <>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.summaryText}
            </p>
            <div className="mt-3 space-y-0">
              <StatRow
                label="Initial humans"
                value={formatPopulation(result.initialH)}
              />
              <StatRow
                label="Initial vampires"
                value={formatPopulation(result.initialV)}
              />
              <StatRow
                label="Final humans"
                value={formatPopulation(result.finalH)}
              />
              <StatRow
                label="Final vampires"
                value={formatPopulation(result.finalV)}
              />
              <StatRow
                label="Human change"
                value={`${result.deltaH >= 0 ? '+' : ''}${formatPopulation(result.deltaH)}`}
              />
              <StatRow
                label="Vampire change"
                value={`${result.deltaV >= 0 ? '+' : ''}${formatPopulation(result.deltaV)}`}
              />
              <StatRow
                label="Peak vampires"
                value={`${formatPopulation(result.peakV)} @ ${formatYears(result.peakVYear)}`}
              />
              <StatRow
                label="Crossover"
                value={
                  result.crossoverYear != null
                    ? `~${formatYears(result.crossoverYear)}`
                    : 'None in window'
                }
              />
            </div>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter valid parameters to run the simulation.
          </p>
        )}
      </div>

      {result ? (
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-accent">
                Population over time
              </h3>
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={logScale}
                  onChange={(e) => setLogScale(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-border"
                />
                Log scale
              </label>
            </div>
            <PopulationOverTimeChart
              points={result.chartPoints}
              crossoverYear={result.crossoverYear}
              logScale={logScale}
            />
          </div>
          <div>
            <h3 className="mb-2 text-sm font-semibold text-accent">
              Population share / crossover
            </h3>
            <PopulationProportionChart
              points={result.chartPoints}
              crossoverYear={result.crossoverYear}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
