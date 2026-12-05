'use client';

import * as React from 'react';
import {
  formatPct,
  formatPopulation,
  formatRatio,
  generateZombieResult,
  buildParamsFromUi,
} from './calculation';
import {
  DailyInfectionsChart,
  HumanVsZombieChart,
  InfectionProgressionChart,
  RatioChart,
} from './PopulationCharts';
import {
  DURATION_PRESETS,
  GUIDANCE_NOTE,
  SCENARIOS,
  createEmptyInput,
  scenarioById,
  type DurationPreset,
  type ScenarioId,
  type ZombieFieldErrors,
  type ZombieInvasionInput,
  type ZombieInvasionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: ZombieInvasionInput;
  errors: ZombieFieldErrors;
  result: ZombieInvasionResult | null;
  onChange: (next: ZombieInvasionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/60 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

const COMPARE_IDS: ScenarioId[] = [
  'slow-moving-dead',
  'classic',
  'fast-infection',
  'resistant-humans',
];

export function ZombieInvasionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [showAdvanced, setShowAdvanced] = React.useState(
    input.scenarioId === 'custom'
  );
  const [logScale, setLogScale] = React.useState(false);
  const [chartTab, setChartTab] = React.useState<
    'hz' | 'compartments' | 'daily' | 'ratio'
  >('hz');

  const applyScenario = (id: ScenarioId) => {
    const next = createEmptyInput(id);
    setShowAdvanced(id === 'custom');
    onChange(next);
  };

  const patch = (partial: Partial<ZombieInvasionInput>) => {
    onChange({
      ...input,
      scenarioId: 'custom',
      ...partial,
    });
  };

  const comparisons = React.useMemo(() => {
    const days =
      input.durationPreset === 'custom'
        ? Number(input.customDays) || 90
        : DURATION_PRESETS.find((d) => d.value === input.durationPreset)
            ?.days ?? 90;
    return COMPARE_IDS.map((id) => {
      const s = scenarioById(id);
      const params = buildParamsFromUi({
        humans: s.humans,
        zombies: s.zombies,
        infected: s.infected,
        transmissionPct: s.transmissionPct,
        contactRate: s.contactRate,
        incubationDays: s.incubationDays,
        conversionPct: s.conversionPct,
        immunityPct: s.immunityPct,
        zombieRemovalPct: s.zombieRemovalPct,
        activityPct: 100,
        efficiencyPct: 100,
        defensePct: s.defensePct,
        recoveryPct: s.recoveryPct,
        days,
      });
      return generateZombieResult({
        scenarioId: id,
        params,
        initialHumans: s.humans,
        initialZombies: s.zombies,
      });
    });
  }, [input.durationPreset, input.customDays]);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Choose your zombie apocalypse scenario
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <label className={`${labelClass} mt-3`} htmlFor="zi-scenario">
          Scenario
        </label>
        <select
          id="zi-scenario"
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
        <p className="mt-2 text-xs text-muted-foreground">
          {scenarioById(input.scenarioId).description}
        </p>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Initial outbreak conditions
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="zi-humans">
              Initial humans
            </label>
            <input
              id="zi-humans"
              className={inputClass}
              value={input.humans}
              onChange={(e) => patch({ humans: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.humans} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-zombies">
              Initial zombies
            </label>
            <input
              id="zi-zombies"
              className={inputClass}
              value={input.zombies}
              onChange={(e) => patch({ zombies: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.zombies} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-infected">
              Initial infected (exposed)
            </label>
            <input
              id="zi-infected"
              className={inputClass}
              value={input.infected}
              onChange={(e) => patch({ infected: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.infected} />
            <p className="mt-1 text-xs text-muted-foreground">
              Counted in E, not as healthy survivors.
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-date">
              Simulation start date (label)
            </label>
            <input
              id="zi-date"
              type="date"
              className={inputClass}
              value={input.startDate}
              onChange={(e) => patch({ startDate: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Infection and transmission
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="zi-tx">
              Transmission probability (%)
            </label>
            <input
              id="zi-tx"
              className={inputClass}
              value={input.transmissionPct}
              onChange={(e) => patch({ transmissionPct: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.transmissionPct} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-contact">
              Contacts per zombie / day
            </label>
            <input
              id="zi-contact"
              className={inputClass}
              value={input.contactRate}
              onChange={(e) => patch({ contactRate: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.contactRate} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-inc">
              Incubation period (days)
            </label>
            <input
              id="zi-inc"
              className={inputClass}
              value={input.incubationDays}
              onChange={(e) => patch({ incubationDays: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.incubationDays} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-conv">
              Conversion rate (% of I → Z / day)
            </label>
            <input
              id="zi-conv"
              className={inputClass}
              value={input.conversionPct}
              onChange={(e) => patch({ conversionPct: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.conversionPct} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-imm">
              Immunity (% → R at start)
            </label>
            <input
              id="zi-imm"
              className={inputClass}
              value={input.immunityPct}
              onChange={(e) => patch({ immunityPct: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.immunityPct} />
          </div>
          <div>
            <label className={labelClass} htmlFor="zi-rec">
              Recovery rate (% of I → R / day)
            </label>
            <input
              id="zi-rec"
              className={inputClass}
              value={input.recoveryPct}
              onChange={(e) => patch({ recoveryPct: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.recoveryPct} />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => setShowAdvanced((v) => !v)}
        >
          Zombie behavior &amp; human survival
          <span className="text-xs font-normal text-muted-foreground">
            {showAdvanced ? 'Hide' : 'Show'}
          </span>
        </button>
        {showAdvanced ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="zi-act">
                Activity level (%)
              </label>
              <input
                id="zi-act"
                className={inputClass}
                value={input.activityPct}
                onChange={(e) => patch({ activityPct: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.activityPct} />
              <p className="mt-1 text-xs text-muted-foreground">
                Scales contact rate (not transmission %).
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="zi-eff">
                Infection efficiency (%)
              </label>
              <input
                id="zi-eff"
                className={inputClass}
                value={input.efficiencyPct}
                onChange={(e) => patch({ efficiencyPct: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.efficiencyPct} />
            </div>
            <div>
              <label className={labelClass} htmlFor="zi-rem">
                Zombie removal (% / day → R)
              </label>
              <input
                id="zi-rem"
                className={inputClass}
                value={input.zombieRemovalPct}
                onChange={(e) => patch({ zombieRemovalPct: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.zombieRemovalPct} />
            </div>
            <div>
              <label className={labelClass} htmlFor="zi-def">
                Human defense (%)
              </label>
              <input
                id="zi-def"
                className={inputClass}
                value={input.defensePct}
                onChange={(e) => patch({ defensePct: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.defensePct} />
              <p className="mt-1 text-xs text-muted-foreground">
                Abstract factor reducing new infections.
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          How long should the simulation run?
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="zi-dur">
              Duration
            </label>
            <select
              id="zi-dur"
              className={selectClass}
              value={input.durationPreset}
              onChange={(e) => {
                const v = e.target.value as DurationPreset;
                const preset = DURATION_PRESETS.find((d) => d.value === v);
                patch({
                  durationPreset: v,
                  customDays:
                    preset?.days != null
                      ? String(preset.days)
                      : input.customDays,
                });
              }}
            >
              {DURATION_PRESETS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
          {input.durationPreset === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="zi-cdays">
                Custom days
              </label>
              <input
                id="zi-cdays"
                className={inputClass}
                value={input.customDays}
                onChange={(e) => patch({ customDays: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.customDays} />
            </div>
          ) : null}
        </div>
      </div>

      {result ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={outClass}>
              <h3 className="text-sm font-semibold text-accent">
                Zombie population
              </h3>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-red-700">
                {formatPopulation(result.finalZombies)}
              </p>
              <div className="mt-2">
                <StatRow
                  label="Initial"
                  value={formatPopulation(result.initialZombies)}
                />
                <StatRow
                  label="Change"
                  value={formatPopulation(result.deltaZombies)}
                />
                <StatRow
                  label="Growth"
                  value={
                    result.zombieGrowthPct == null
                      ? 'n/a'
                      : formatPct(result.zombieGrowthPct)
                  }
                />
                <StatRow
                  label="Peak"
                  value={`${formatPopulation(result.peakZombies)} (day ${result.peakZombieDay})`}
                />
              </div>
            </div>
            <div className={outClass}>
              <h3 className="text-sm font-semibold text-accent">
                Human population
              </h3>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-blue-700">
                {formatPopulation(result.finalHumans)}
              </p>
              <div className="mt-2">
                <StatRow
                  label="Initial"
                  value={formatPopulation(result.initialHumans)}
                />
                <StatRow
                  label="Change"
                  value={formatPopulation(result.deltaHumans)}
                />
                <StatRow
                  label="Remaining"
                  value={formatPct(result.humanPctRemaining)}
                />
                <StatRow
                  label="Resistant / removed (R)"
                  value={formatPopulation(result.finalR)}
                />
              </div>
            </div>
            <div className={outClass}>
              <h3 className="text-sm font-semibold text-accent">
                Infection status
              </h3>
              <div className="mt-2">
                <StatRow
                  label="Exposed (E)"
                  value={formatPopulation(result.finalE)}
                />
                <StatRow
                  label="Infectious (I)"
                  value={formatPopulation(result.finalI)}
                />
                <StatRow
                  label="Total infections"
                  value={formatPopulation(result.totalInfections)}
                />
                <StatRow
                  label="Total conversions"
                  value={formatPopulation(result.totalConversions)}
                />
              </div>
            </div>
            <div className={outClass}>
              <h3 className="text-sm font-semibold text-accent">
                Outbreak summary
              </h3>
              <p className="mt-2 text-lg font-semibold text-accent">
                {result.statusLabel}
              </p>
              <div className="mt-2">
                <StatRow
                  label="Zombie : human"
                  value={formatRatio(result.finalRatio)}
                />
                <StatRow
                  label="Duration"
                  value={`${result.params.days} days`}
                />
                <StatRow label="Scenario" value={result.scenarioLabel} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Fictional status from model thresholds—not a real emergency
                classification. Population remaining % is not an individual
                survival probability.
              </p>
            </div>
          </div>

          <div className={sectionClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-accent">
                Population charts
              </h3>
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={logScale}
                  onChange={(e) => setLogScale(e.target.checked)}
                />
                Log scale
              </label>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(
                [
                  ['hz', 'Humans vs zombies'],
                  ['compartments', 'Compartments'],
                  ['daily', 'Daily infections'],
                  ['ratio', 'Z:H ratio'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`rounded-lg border px-2.5 py-1 text-xs ${
                    chartTab === id
                      ? 'border-primary bg-primary/10 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                  onClick={() => setChartTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-3">
              {chartTab === 'hz' ? (
                <HumanVsZombieChart
                  points={result.chartPoints}
                  logScale={logScale}
                />
              ) : null}
              {chartTab === 'compartments' ? (
                <InfectionProgressionChart
                  points={result.chartPoints}
                  logScale={logScale}
                />
              ) : null}
              {chartTab === 'daily' ? (
                <DailyInfectionsChart points={result.chartPoints} />
              ) : null}
              {chartTab === 'ratio' ? (
                <RatioChart points={result.chartPoints} />
              ) : null}
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Scenario comparison (same duration)
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Preset endpoints at {result.params.days} days with each
              scenario&apos;s own starting assumptions.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[28rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="py-1.5 pr-2">Scenario</th>
                    <th className="py-1.5 pr-2">Humans</th>
                    <th className="py-1.5 pr-2">Zombies</th>
                    <th className="py-1.5">Ratio</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((c) => (
                    <tr
                      key={c.scenarioId}
                      className="border-b border-border/60"
                    >
                      <td className="py-1.5 pr-2 text-accent">{c.scenarioLabel}</td>
                      <td className="py-1.5 pr-2 tabular-nums">
                        {formatPopulation(c.finalHumans)}
                      </td>
                      <td className="py-1.5 pr-2 tabular-nums">
                        {formatPopulation(c.finalZombies)}
                      </td>
                      <td className="py-1.5 tabular-nums">
                        {formatRatio(c.finalRatio)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
