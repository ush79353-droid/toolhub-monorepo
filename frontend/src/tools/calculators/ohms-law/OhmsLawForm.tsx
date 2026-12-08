'use client';

import { CircuitDiagram } from './OhmsLawDiagrams';
import {
  formatElectricalValue,
  rescaleCurrent,
  rescalePower,
  rescaleResistance,
  rescaleVoltage,
} from './calculation';
import {
  CURRENT_UNIT_LABEL,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  POWER_UNIT_LABEL,
  RESISTANCE_UNIT_LABEL,
  RESISTANCE_UNIT_SHORT,
  VOLTAGE_UNIT_LABEL,
  type CurrentUnit,
  type OhmsLawFieldErrors,
  type OhmsLawInput,
  type OhmsLawResult,
  type OhmsVariable,
  type PowerUnit,
  type ResistanceUnit,
  type VoltageUnit,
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

interface Props {
  input: OhmsLawInput;
  errors: OhmsLawFieldErrors;
  result: OhmsLawResult | null;
  onChange: (next: OhmsLawInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

function isCalculated(
  result: OhmsLawResult | null,
  variable: OhmsVariable,
  raw: string,
): boolean {
  if (!result || raw.trim() !== '') return false;
  return result.calculated.includes(variable);
}

export function OhmsLawForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<OhmsLawInput>) =>
    onChange({ ...input, ...patch });

  const changeVoltageUnit = (next: VoltageUnit) => {
    if (next === input.voltageUnit) return;
    const raw = input.voltage.trim();
    if (!raw) {
      set({ voltageUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ voltageUnit: next });
      return;
    }
    set({
      voltageUnit: next,
      voltage: String(
        Number(rescaleVoltage(n, input.voltageUnit, next).toPrecision(8)),
      ),
    });
  };

  const changeCurrentUnit = (next: CurrentUnit) => {
    if (next === input.currentUnit) return;
    const raw = input.current.trim();
    if (!raw) {
      set({ currentUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ currentUnit: next });
      return;
    }
    set({
      currentUnit: next,
      current: String(
        Number(rescaleCurrent(n, input.currentUnit, next).toPrecision(8)),
      ),
    });
  };

  const changeResistanceUnit = (next: ResistanceUnit) => {
    if (next === input.resistanceUnit) return;
    const raw = input.resistance.trim();
    if (!raw) {
      set({ resistanceUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ resistanceUnit: next });
      return;
    }
    set({
      resistanceUnit: next,
      resistance: String(
        Number(
          rescaleResistance(n, input.resistanceUnit, next).toPrecision(8),
        ),
      ),
    });
  };

  const changePowerUnit = (next: PowerUnit) => {
    if (next === input.powerUnit) return;
    const raw = input.power.trim();
    if (!raw) {
      set({ powerUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ powerUnit: next });
      return;
    }
    set({
      powerUnit: next,
      power: String(
        Number(rescalePower(n, input.powerUnit, next).toPrecision(8)),
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Enter any two of voltage, current, resistance, and power. Leave the
        other two empty, then Calculate.
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="ohm-v">
                Voltage (V)
                {isCalculated(result, 'V', input.voltage) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="ohm-v"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.voltage}
                  onChange={(e) => set({ voltage: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Voltage unit"
                  value={input.voltageUnit}
                  onChange={(e) =>
                    changeVoltageUnit(e.target.value as VoltageUnit)
                  }
                >
                  {(Object.keys(VOLTAGE_UNIT_LABEL) as VoltageUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {VOLTAGE_UNIT_LABEL[u]}
                      </option>
                    ),
                  )}
                </select>
              </div>
              {errors.voltage ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.voltage}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="ohm-i">
                Current (I)
                {isCalculated(result, 'I', input.current) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="ohm-i"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.current}
                  onChange={(e) => set({ current: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Current unit"
                  value={input.currentUnit}
                  onChange={(e) =>
                    changeCurrentUnit(e.target.value as CurrentUnit)
                  }
                >
                  {(Object.keys(CURRENT_UNIT_LABEL) as CurrentUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {CURRENT_UNIT_LABEL[u]}
                      </option>
                    ),
                  )}
                </select>
              </div>
              {errors.current ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.current}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="ohm-r">
                Resistance (R)
                {isCalculated(result, 'R', input.resistance) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="ohm-r"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.resistance}
                  onChange={(e) => set({ resistance: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className="h-11 max-w-[9.5rem] shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Resistance unit"
                  value={input.resistanceUnit}
                  onChange={(e) =>
                    changeResistanceUnit(e.target.value as ResistanceUnit)
                  }
                >
                  {(
                    Object.keys(RESISTANCE_UNIT_LABEL) as ResistanceUnit[]
                  ).map((u) => (
                    <option key={u} value={u}>
                      {RESISTANCE_UNIT_LABEL[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.resistance ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.resistance}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="ohm-p">
                Power (P)
                {isCalculated(result, 'P', input.power) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="ohm-p"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.power}
                  onChange={(e) => set({ power: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Power unit"
                  value={input.powerUnit}
                  onChange={(e) =>
                    changePowerUnit(e.target.value as PowerUnit)
                  }
                >
                  {(Object.keys(POWER_UNIT_LABEL) as PowerUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {POWER_UNIT_LABEL[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.power ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.power}
                </p>
              ) : null}
            </div>

            {errors.form ? (
              <p className="text-xs text-destructive" role="alert">
                {errors.form}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2 pt-1">
              <button type="button" className={btnPrimary} onClick={onCalculate}>
                Calculate
              </button>
              <button type="button" className={btnSecondary} onClick={onClear}>
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className={sectionClass}>
            <p className="mb-2 text-[13px] font-medium text-accent">
              Circuit illustration
            </p>
            <CircuitDiagram result={result} />
          </div>

          {result ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
              <p className="text-[13px] font-semibold text-accent">Results</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Formula: {result.formulaUsed}
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Voltage</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatElectricalValue(result.display.voltage)}{' '}
                    {result.voltageUnit}
                    {result.calculated.includes('V') ? ' *' : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Current</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatElectricalValue(result.display.current)}{' '}
                    {result.currentUnit}
                    {result.calculated.includes('I') ? ' *' : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Resistance</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatElectricalValue(result.display.resistance)}{' '}
                    {RESISTANCE_UNIT_SHORT[result.resistanceUnit]}
                    {result.calculated.includes('R') ? ' *' : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Power</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    {formatElectricalValue(result.display.power)}{' '}
                    {result.powerUnit}
                    {result.calculated.includes('P') ? ' *' : ''}
                  </dd>
                </div>
              </dl>
              <p className="mt-2 text-[11px] text-muted-foreground">
                * calculated from the two known inputs
              </p>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                {result.breakdown}
              </pre>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">{EMPTY_RESULT_MESSAGE}</p>
          )}
        </div>
      </div>
    </div>
  );
}
