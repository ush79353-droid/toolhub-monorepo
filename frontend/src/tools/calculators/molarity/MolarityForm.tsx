'use client';

import Link from 'next/link';
import { calculateMolecularWeight } from '@/tools/calculators/molecular-weight/calculation';
import { COMMON_COMPOUNDS } from '@/tools/calculators/molecular-weight/commonCompounds';
import {
  formatMolarityValue,
  rescaleConcentration,
  rescaleMass,
  rescaleMolecularWeight,
  rescaleVolume,
} from './calculation';
import {
  CONC_UNIT_LABEL,
  CONC_UNIT_SHORT,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  MASS_UNIT_LABEL,
  MASS_UNIT_SHORT,
  MW_UNIT_LABEL,
  MW_UNIT_SHORT,
  VARIABLE_LABEL,
  VOLUME_UNIT_LABEL,
  VOLUME_UNIT_SHORT,
  type ConcentrationUnit,
  type MassUnit,
  type MolarityFieldErrors,
  type MolarityInput,
  type MolarityResult,
  type MolarityVariable,
  type MolecularWeightUnit,
  type VolumeUnit,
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

interface Props {
  input: MolarityInput;
  errors: MolarityFieldErrors;
  result: MolarityResult | null;
  onChange: (next: MolarityInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

function isCalculated(
  result: MolarityResult | null,
  variable: MolarityVariable,
  raw: string,
): boolean {
  if (!result || raw.trim() !== '') return false;
  return result.calculated === variable;
}

export function MolarityForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<MolarityInput>) =>
    onChange({ ...input, ...patch });

  const changeMassUnit = (next: MassUnit) => {
    if (next === input.massUnit) return;
    const raw = input.mass.trim();
    if (!raw) {
      set({ massUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ massUnit: next });
      return;
    }
    set({
      massUnit: next,
      mass: String(Number(rescaleMass(n, input.massUnit, next).toPrecision(8))),
    });
  };

  const changeMwUnit = (next: MolecularWeightUnit) => {
    if (next === input.molecularWeightUnit) return;
    const raw = input.molecularWeight.trim();
    if (!raw) {
      set({ molecularWeightUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ molecularWeightUnit: next });
      return;
    }
    set({
      molecularWeightUnit: next,
      molecularWeight: String(
        Number(
          rescaleMolecularWeight(
            n,
            input.molecularWeightUnit,
            next,
          ).toPrecision(8),
        ),
      ),
    });
  };

  const changeVolumeUnit = (next: VolumeUnit) => {
    if (next === input.volumeUnit) return;
    const raw = input.volume.trim();
    if (!raw) {
      set({ volumeUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ volumeUnit: next });
      return;
    }
    set({
      volumeUnit: next,
      volume: String(
        Number(rescaleVolume(n, input.volumeUnit, next).toPrecision(8)),
      ),
    });
  };

  const changeConcUnit = (next: ConcentrationUnit) => {
    if (next === input.concentrationUnit) return;
    const raw = input.concentration.trim();
    if (!raw) {
      set({ concentrationUnit: next });
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      set({ concentrationUnit: next });
      return;
    }
    set({
      concentrationUnit: next,
      concentration: String(
        Number(
          rescaleConcentration(
            n,
            input.concentrationUnit,
            next,
          ).toPrecision(8),
        ),
      ),
    });
  };

  const selectChemical = (formula: string) => {
    if (!formula) {
      set({ selectedChemical: '' });
      return;
    }
    try {
      const mw = calculateMolecularWeight(formula);
      const display = convertMwToSelectedUnit(
        mw.molecularWeight,
        input.molecularWeightUnit,
      );
      set({
        selectedChemical: formula,
        molecularWeight: String(Number(display.toPrecision(8))),
      });
    } catch {
      set({ selectedChemical: formula });
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Modify the values and click the Calculate button to use. Leave exactly
        one field empty to solve for that variable.
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="mol-mass">
                Mass
                {isCalculated(result, 'mass', input.mass) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="mol-mass"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.mass}
                  onChange={(e) => set({ mass: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className={selectClass}
                  aria-label="Mass unit"
                  value={input.massUnit}
                  onChange={(e) => changeMassUnit(e.target.value as MassUnit)}
                >
                  {(Object.keys(MASS_UNIT_LABEL) as MassUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {MASS_UNIT_LABEL[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.mass ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.mass}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="mol-mw">
                Molecular Weight
                {isCalculated(
                  result,
                  'molecularWeight',
                  input.molecularWeight,
                ) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="mol-mw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.molecularWeight}
                  onChange={(e) =>
                    set({
                      molecularWeight: e.target.value,
                      selectedChemical: '',
                    })
                  }
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className={selectClass}
                  aria-label="Molecular weight unit"
                  value={input.molecularWeightUnit}
                  onChange={(e) =>
                    changeMwUnit(e.target.value as MolecularWeightUnit)
                  }
                >
                  {(
                    Object.keys(MW_UNIT_LABEL) as MolecularWeightUnit[]
                  ).map((u) => (
                    <option key={u} value={u}>
                      {MW_UNIT_LABEL[u]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <label className="sr-only" htmlFor="mol-chem">
                  Select Chemical
                </label>
                <select
                  id="mol-chem"
                  className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-white px-2 text-xs text-accent outline-none focus:ring-2 focus:ring-ring"
                  value={input.selectedChemical}
                  onChange={(e) => selectChemical(e.target.value)}
                >
                  <option value="">Select Chemical —</option>
                  {COMMON_COMPOUNDS.map((c) => (
                    <option key={c.formula} value={c.formula}>
                      {c.name} ({c.formula})
                    </option>
                  ))}
                </select>
                <Link
                  href="/tools/molecular-weight-calculator"
                  className="inline-flex h-10 shrink-0 items-center rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40"
                >
                  Molecular Weight Calculator
                </Link>
              </div>
              {errors.molecularWeight ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.molecularWeight}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="mol-vol">
                Volume
                {isCalculated(result, 'volume', input.volume) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="mol-vol"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.volume}
                  onChange={(e) => set({ volume: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className={selectClass}
                  aria-label="Volume unit"
                  value={input.volumeUnit}
                  onChange={(e) =>
                    changeVolumeUnit(e.target.value as VolumeUnit)
                  }
                >
                  {(Object.keys(VOLUME_UNIT_LABEL) as VolumeUnit[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {VOLUME_UNIT_LABEL[u]}
                      </option>
                    ),
                  )}
                </select>
              </div>
              {errors.volume ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.volume}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="mol-conc">
                Concentration
                {isCalculated(
                  result,
                  'concentration',
                  input.concentration,
                ) ? (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-normal text-sky-800">
                    calculated
                  </span>
                ) : null}
              </label>
              <div className={shellClass}>
                <input
                  id="mol-conc"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.concentration}
                  onChange={(e) => set({ concentration: e.target.value })}
                  autoComplete="off"
                  placeholder="Leave empty to solve"
                />
                <select
                  className={selectClass}
                  aria-label="Concentration unit"
                  value={input.concentrationUnit}
                  onChange={(e) =>
                    changeConcUnit(e.target.value as ConcentrationUnit)
                  }
                >
                  {(
                    Object.keys(CONC_UNIT_LABEL) as ConcentrationUnit[]
                  ).map((u) => (
                    <option key={u} value={u}>
                      {CONC_UNIT_LABEL[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.concentration ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.concentration}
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
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 font-mono text-xs text-accent sm:px-4 sm:text-sm">
            Molarity = Mass / (Molecular Weight × Volume)
            <br />
            <span className="font-sans text-muted-foreground">
              M = m / (MW × V)
            </span>
          </div>

          <div className={sectionClass}>
            <p className="text-[13px] font-medium text-accent">Related</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Need molar mass from a formula?
            </p>
            <Link
              href="/tools/molecular-weight-calculator"
              className="mt-2 inline-flex text-sm font-medium text-accent underline-offset-2 hover:underline"
            >
              Molecular Weight Calculator
            </Link>
          </div>

          {result ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-3 sm:px-4">
              <p className="text-[13px] font-semibold text-accent">Result</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                {result.primaryLabel}: {formatMolarityValue(result.primaryValue)}{' '}
                {result.primaryUnit}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Formula: {result.formulaUsed}
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {(
                  [
                    'mass',
                    'molecularWeight',
                    'volume',
                    'concentration',
                  ] as const
                ).map((key) => (
                  <div key={key}>
                    <dt className="text-xs text-muted-foreground">
                      {VARIABLE_LABEL[key]}
                    </dt>
                    <dd className="font-semibold tabular-nums text-accent">
                      {formatMolarityValue(result.display[key])}{' '}
                      {unitShort(key, result)}
                      {result.calculated === key ? ' *' : ''}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-[11px] text-muted-foreground">
                * calculated from the three known inputs
              </p>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                {result.breakdown}
              </pre>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {EMPTY_RESULT_MESSAGE}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function unitShort(
  key: MolarityVariable,
  result: MolarityResult,
): string {
  if (key === 'mass') return MASS_UNIT_SHORT[result.massUnit];
  if (key === 'molecularWeight')
    return MW_UNIT_SHORT[result.molecularWeightUnit];
  if (key === 'volume') return VOLUME_UNIT_SHORT[result.volumeUnit];
  return CONC_UNIT_SHORT[result.concentrationUnit];
}

function convertMwToSelectedUnit(
  gPerMol: number,
  unit: MolecularWeightUnit,
): number {
  if (unit === 'kg_per_mol') return gPerMol / 1000;
  return gPerMol; // g/mol and mg/mmol are numerically equal
}
