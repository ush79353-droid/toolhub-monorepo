'use client';

import {
  applyNominalDefaults,
  type FloorJoistFieldErrors,
} from './validation';
import type {
  DeflectionLimit,
  FloorJoistInput,
  FloorJoistResult,
  LumberGrade,
  NominalJoist,
  WoodSpeciesId,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: FloorJoistInput;
  errors: FloorJoistFieldErrors;
  result: FloorJoistResult | null;
  onChange: (input: FloorJoistInput) => void;
}

export function FloorJoistForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FloorJoistInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate joist count/cost or deflection-limited span (AWC 2021 E). Not
        engineered design.
      </p>

      <div>
        <p className={labelClass}>Calculation options</p>
        <div className="flex gap-4 text-sm text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="fj-mode"
              checked={input.mode === 'cost'}
              onChange={() => set({ mode: 'cost' })}
            />
            cost
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="fj-mode"
              checked={input.mode === 'span'}
              onChange={() => set({ mode: 'span' })}
            />
            span
          </label>
        </div>
      </div>

      {input.mode === 'cost' ? (
        <>
          {(
            [
              ['lengthM', 'Floor length', 'm'],
              ['widthM', 'Floor width', 'm'],
            ] as const
          ).map(([key, label, unit]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`fj-${key}`}>
                {label}
              </label>
              <div className={shellClass}>
                <input
                  id={`fj-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                  aria-invalid={Boolean(errors[key])}
                  autoComplete="off"
                />
                <span className={unitClass}>{unit}</span>
              </div>
              {errors[key] ? (
                <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
              ) : null}
            </div>
          ))}
        </>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="fj-nom">
          Nominal joist size
        </label>
        <select
          id="fj-nom"
          className={selectClass}
          value={input.nominal}
          onChange={(e) => {
            const nominal = e.target.value as NominalJoist;
            set({ nominal, ...applyNominalDefaults(nominal) });
          }}
        >
          {(['2x4', '2x6', '2x8', '2x10', '2x12', 'custom'] as const).map(
            (n) => (
              <option key={n} value={n}>
                {n === 'custom' ? 'Custom' : `${n.replace('x', ' in × ')} in`}
              </option>
            ),
          )}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="fj-th">
            Actual thickness
          </label>
          <div className={shellClass}>
            <input
              id="fj-th"
              className={inputClass}
              inputMode="decimal"
              value={input.thicknessCm}
              onChange={(e) =>
                set({ thicknessCm: e.target.value, nominal: 'custom' })
              }
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="fj-ht">
            Actual height
          </label>
          <div className={shellClass}>
            <input
              id="fj-ht"
              className={inputClass}
              inputMode="decimal"
              value={input.heightCm}
              onChange={(e) =>
                set({ heightCm: e.target.value, nominal: 'custom' })
              }
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="fj-sp">
          On-center spacing
        </label>
        <div className={shellClass}>
          <input
            id="fj-sp"
            className={inputClass}
            inputMode="decimal"
            value={input.spacingCm}
            onChange={(e) => set({ spacingCm: e.target.value })}
            aria-invalid={Boolean(errors.spacingCm)}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.spacingCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.spacingCm}</p>
        ) : null}
      </div>

      {input.mode === 'cost' ? (
        <>
          {(
            [
              ['priceFloor', 'Price per floor joist', 'PKR'],
              ['priceEnd', 'Price per end joist', 'PKR'],
              ['wastePct', 'Waste', '%'],
            ] as const
          ).map(([key, label, unit]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`fj-${key}`}>
                {label}
              </label>
              <div className={shellClass}>
                <input
                  id={`fj-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                  aria-invalid={Boolean(errors[key])}
                  autoComplete="off"
                />
                <span className={unitClass}>{unit}</span>
              </div>
              {errors[key] ? (
                <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
              ) : null}
            </div>
          ))}
        </>
      ) : (
        <>
          <div>
            <label className={labelClass} htmlFor="fj-spx">
              Wood species
            </label>
            <select
              id="fj-spx"
              className={selectClass}
              value={input.species}
              onChange={(e) =>
                set({ species: e.target.value as WoodSpeciesId })
              }
            >
              <option value="douglas-fir-larch">Douglas Fir-Larch</option>
              <option value="hem-fir">Hem-Fir</option>
              <option value="southern-pine">Southern Pine</option>
              <option value="spruce-pine-fir">Spruce-Pine-Fir</option>
              <option value="custom">Custom E</option>
            </select>
          </div>
          {input.species === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="fj-e">
                Modulus of elasticity E
              </label>
              <div className={shellClass}>
                <input
                  id="fj-e"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customEPsi}
                  onChange={(e) => set({ customEPsi: e.target.value })}
                  autoComplete="off"
                />
                <span className={unitClass}>psi</span>
              </div>
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="fj-gr">
                Lumber grade
              </label>
              <select
                id="fj-gr"
                className={selectClass}
                value={input.grade}
                onChange={(e) =>
                  set({ grade: e.target.value as LumberGrade })
                }
              >
                <option value="select">Select Structural</option>
                <option value="no1">No. 1</option>
                <option value="no2">No. 2</option>
                <option value="no3">No. 3</option>
                <option value="stud">Stud</option>
                <option value="construction">Construction</option>
                <option value="standard">Standard</option>
                <option value="utility">Utility</option>
              </select>
            </div>
          )}
          <div>
            <label className={labelClass} htmlFor="fj-def">
              Deflection limit
            </label>
            <select
              id="fj-def"
              className={selectClass}
              value={input.deflection}
              onChange={(e) =>
                set({
                  deflection: Number(e.target.value) as DeflectionLimit,
                })
              }
            >
              {[240, 360, 480, 600, 720].map((n) => (
                <option key={n} value={n}>
                  L/{n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="fj-load">
              Total floor load
            </label>
            <div className={shellClass}>
              <input
                id="fj-load"
                className={inputClass}
                inputMode="decimal"
                value={input.loadPsf}
                onChange={(e) => set({ loadPsf: e.target.value })}
                aria-invalid={Boolean(errors.loadPsf)}
                autoComplete="off"
              />
              <span className={unitClass}>psf</span>
            </div>
            {errors.loadPsf ? (
              <p className="mt-1 text-xs text-rose-600">{errors.loadPsf}</p>
            ) : null}
          </div>
        </>
      )}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        {result?.kind === 'cost' ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Floor joist length
              </span>
              <span className="tabular-nums font-semibold text-accent">
                {result.joistLengthM} m
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Floor joists quantity
              </span>
              <span className="tabular-nums font-semibold text-accent">
                {result.joistQty}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                End joist length
              </span>
              <span className="tabular-nums text-accent">
                {result.endJoistLengthM} m
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                End joists quantity
              </span>
              <span className="tabular-nums text-accent">
                {result.endJoistQty}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Cost of floor joists
              </span>
              <span className="text-base font-semibold tabular-nums text-accent">
                {result.totalCost} PKR
              </span>
            </div>
          </>
        ) : result?.kind === 'span' ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">
              Maximum allowable span
            </span>
            <span className="text-base font-semibold tabular-nums text-accent">
              {result.maxSpanM} m ({result.maxSpanFt} ft)
            </span>
          </div>
        ) : (
          <p className="py-2 text-sm text-muted-foreground">Enter inputs…</p>
        )}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
