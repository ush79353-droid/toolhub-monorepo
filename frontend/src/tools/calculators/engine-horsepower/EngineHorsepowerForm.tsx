'use client';

import Link from 'next/link';
import {
  formatHp,
  rescaleSpeed,
  rescaleTime,
  rescaleWeight,
} from './calculation';
import {
  SPEED_UNIT_LABEL,
  SPEED_UNIT_SHORT,
  TIME_UNIT_LABEL,
  TIME_UNIT_SHORT,
  WEIGHT_UNIT_LABEL,
  WEIGHT_UNIT_SHORT,
  type EtFieldErrors,
  type EtInput,
  type EtResult,
  type SpeedUnit,
  type TimeUnit,
  type TrapFieldErrors,
  type TrapInput,
  type TrapResult,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';
const selectClass =
  'h-11 max-w-[11rem] shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const formulaBox =
  'mt-2 overflow-x-auto rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 font-mono text-[11px] text-accent sm:text-xs';

interface Props {
  etInput: EtInput;
  etErrors: EtFieldErrors;
  etResult: EtResult | null;
  trapInput: TrapInput;
  trapErrors: TrapFieldErrors;
  trapResult: TrapResult | null;
  onEtChange: (next: EtInput) => void;
  onTrapChange: (next: TrapInput) => void;
  onEtCalculate: () => void;
  onTrapCalculate: () => void;
  onEtClear: () => void;
  onTrapClear: () => void;
}

export function EngineHorsepowerForm({
  etInput,
  etErrors,
  etResult,
  trapInput,
  trapErrors,
  trapResult,
  onEtChange,
  onTrapChange,
  onEtCalculate,
  onTrapCalculate,
  onEtClear,
  onTrapClear,
}: Props) {
  const setEt = (patch: Partial<EtInput>) =>
    onEtChange({ ...etInput, ...patch });
  const setTrap = (patch: Partial<TrapInput>) =>
    onTrapChange({ ...trapInput, ...patch });

  const changeEtWeightUnit = (next: WeightUnit) => {
    if (next === etInput.weightUnit) return;
    const raw = etInput.weight.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      setEt({ weightUnit: next });
      return;
    }
    setEt({
      weightUnit: next,
      weight: String(
        Number(
          rescaleWeight(Number(raw), etInput.weightUnit, next).toPrecision(8),
        ),
      ),
    });
  };

  const changeEtTimeUnit = (next: TimeUnit) => {
    if (next === etInput.timeUnit) return;
    const raw = etInput.et.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      setEt({ timeUnit: next });
      return;
    }
    setEt({
      timeUnit: next,
      et: String(
        Number(rescaleTime(Number(raw), etInput.timeUnit, next).toPrecision(8)),
      ),
    });
  };

  const changeTrapWeightUnit = (next: WeightUnit) => {
    if (next === trapInput.weightUnit) return;
    const raw = trapInput.weight.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      setTrap({ weightUnit: next });
      return;
    }
    setTrap({
      weightUnit: next,
      weight: String(
        Number(
          rescaleWeight(
            Number(raw),
            trapInput.weightUnit,
            next,
          ).toPrecision(8),
        ),
      ),
    });
  };

  const changeTrapSpeedUnit = (next: SpeedUnit) => {
    if (next === trapInput.speedUnit) return;
    const raw = trapInput.speed.trim();
    if (!raw || !Number.isFinite(Number(raw))) {
      setTrap({ speedUnit: next });
      return;
    }
    setTrap({
      speedUnit: next,
      speed: String(
        Number(
          rescaleSpeed(Number(raw), trapInput.speedUnit, next).toPrecision(8),
        ),
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div className={bannerClass} role="note">
        Modify the values and click the Calculate button to use.
      </div>

      <div className="text-xs text-muted-foreground">
        Related:{' '}
        <Link
          href="/tools/horsepower-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Horsepower Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/wheel-horsepower-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Wheel Horsepower Calculator
        </Link>
      </div>

      {/* ET Method */}
      <section aria-labelledby="ehp-et-heading" className="space-y-3">
        <h3
          id="ehp-et-heading"
          className="text-base font-semibold text-accent"
        >
          The Elapsed Time (ET) Method
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Uses vehicle weight and quarter-mile (402.3 m) elapsed time:
        </p>
        <div className={formulaBox}>HP = Weight / (ET / 5.825)³</div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
          <div className={sectionClass}>
            <div className="space-y-3">
              <div>
                <label className={labelClass} htmlFor="ehp-et-weight">
                  Vehicle Weight
                </label>
                <div className={shellClass}>
                  <input
                    id="ehp-et-weight"
                    className={inputClass}
                    inputMode="decimal"
                    value={etInput.weight}
                    onChange={(e) => setEt({ weight: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="ET weight unit"
                    value={etInput.weightUnit}
                    onChange={(e) =>
                      changeEtWeightUnit(e.target.value as WeightUnit)
                    }
                  >
                    {(Object.keys(WEIGHT_UNIT_LABEL) as WeightUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {WEIGHT_UNIT_LABEL[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                {etErrors.weight ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {etErrors.weight}
                  </p>
                ) : null}
              </div>

              <div>
                <label className={labelClass} htmlFor="ehp-et-time">
                  Time to Finish Quarter Mile (ET)
                </label>
                <div className={shellClass}>
                  <input
                    id="ehp-et-time"
                    className={inputClass}
                    inputMode="decimal"
                    value={etInput.et}
                    onChange={(e) => setEt({ et: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="ET time unit"
                    value={etInput.timeUnit}
                    onChange={(e) =>
                      changeEtTimeUnit(e.target.value as TimeUnit)
                    }
                  >
                    {(Object.keys(TIME_UNIT_LABEL) as TimeUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {TIME_UNIT_LABEL[u]}
                      </option>
                    ))}
                  </select>
                </div>
                {etErrors.et ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {etErrors.et}
                  </p>
                ) : null}
              </div>

              {etErrors.form ? (
                <p className="text-xs text-destructive" role="alert">
                  {etErrors.form}
                </p>
              ) : null}

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={onEtCalculate}
                >
                  Calculate
                </button>
                <button
                  type="button"
                  className={btnSecondary}
                  onClick={onEtClear}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div>
            {etResult ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
                <p className="text-[13px] font-semibold text-accent">
                  Estimated Engine Horsepower
                </p>
                <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                  {formatHp(etResult.horsepower)} HP
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Weight: {formatHp(etResult.weightInput)}{' '}
                  {WEIGHT_UNIT_SHORT[etResult.weightUnit]} (
                  {formatHp(etResult.weightLb)} lb)
                </p>
                <p className="text-xs text-muted-foreground">
                  ET: {formatHp(etResult.etInput)}{' '}
                  {TIME_UNIT_SHORT[etResult.timeUnit]} (
                  {formatHp(etResult.etSeconds)} s)
                </p>
                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                  {etResult.breakdown}
                </pre>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Enter weight and ET, then Calculate.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Trap-Speed Method */}
      <section aria-labelledby="ehp-trap-heading" className="space-y-3">
        <h3
          id="ehp-trap-heading"
          className="text-base font-semibold text-accent"
        >
          The Trap-Speed Method
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Uses vehicle weight and speed at the quarter-mile point (not average
          speed):
        </p>
        <div className={formulaBox}>HP = Weight × (Speed / 234)³</div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
          <div className={sectionClass}>
            <div className="space-y-3">
              <div>
                <label className={labelClass} htmlFor="ehp-trap-weight">
                  Vehicle Weight
                </label>
                <div className={shellClass}>
                  <input
                    id="ehp-trap-weight"
                    className={inputClass}
                    inputMode="decimal"
                    value={trapInput.weight}
                    onChange={(e) => setTrap({ weight: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="Trap weight unit"
                    value={trapInput.weightUnit}
                    onChange={(e) =>
                      changeTrapWeightUnit(e.target.value as WeightUnit)
                    }
                  >
                    {(Object.keys(WEIGHT_UNIT_LABEL) as WeightUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {WEIGHT_UNIT_LABEL[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                {trapErrors.weight ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {trapErrors.weight}
                  </p>
                ) : null}
              </div>

              <div>
                <label className={labelClass} htmlFor="ehp-trap-speed">
                  Speed When Finishing Quarter Mile
                </label>
                <div className={shellClass}>
                  <input
                    id="ehp-trap-speed"
                    className={inputClass}
                    inputMode="decimal"
                    value={trapInput.speed}
                    onChange={(e) => setTrap({ speed: e.target.value })}
                    autoComplete="off"
                  />
                  <select
                    className={selectClass}
                    aria-label="Trap speed unit"
                    value={trapInput.speedUnit}
                    onChange={(e) =>
                      changeTrapSpeedUnit(e.target.value as SpeedUnit)
                    }
                  >
                    {(Object.keys(SPEED_UNIT_LABEL) as SpeedUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {SPEED_UNIT_LABEL[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                {trapErrors.speed ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {trapErrors.speed}
                  </p>
                ) : null}
              </div>

              {trapErrors.form ? (
                <p className="text-xs text-destructive" role="alert">
                  {trapErrors.form}
                </p>
              ) : null}

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={onTrapCalculate}
                >
                  Calculate
                </button>
                <button
                  type="button"
                  className={btnSecondary}
                  onClick={onTrapClear}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div>
            {trapResult ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
                <p className="text-[13px] font-semibold text-accent">
                  Estimated Engine Horsepower
                </p>
                <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                  {formatHp(trapResult.horsepower)} HP
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Weight: {formatHp(trapResult.weightInput)}{' '}
                  {WEIGHT_UNIT_SHORT[trapResult.weightUnit]} (
                  {formatHp(trapResult.weightLb)} lb)
                </p>
                <p className="text-xs text-muted-foreground">
                  Trap: {formatHp(trapResult.speedInput)}{' '}
                  {SPEED_UNIT_SHORT[trapResult.speedUnit]} (
                  {formatHp(trapResult.speedMph)} mph)
                </p>
                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                  {trapResult.breakdown}
                </pre>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Enter weight and trap speed, then Calculate.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
