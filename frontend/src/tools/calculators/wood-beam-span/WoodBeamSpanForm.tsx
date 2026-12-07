'use client';

import type { WoodBeamSpanResult } from './calculation';
import {
  BEAM_SIZES,
  GRADE_OPTIONS,
  SPECIES_OPTIONS,
  type BeamSize,
  type LumberGrade,
  type WoodSpecies,
} from './design-values';
import type {
  WoodBeamSpanFieldErrors,
  WoodBeamSpanInput,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: WoodBeamSpanInput;
  errors: WoodBeamSpanFieldErrors;
  result: WoodBeamSpanResult | null;
  onChange: (input: WoodBeamSpanInput) => void;
}

function Read({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function WoodBeamSpanForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WoodBeamSpanInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational NDS-based check. Not a substitute for licensed engineering.
      </p>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Lumber details</p>
        <div>
          <label className={labelClass} htmlFor="wb-sp">
            Wood species
          </label>
          <div className={shellClass}>
            <select
              id="wb-sp"
              className={`${inputClass} appearance-none`}
              value={input.species}
              onChange={(e) =>
                set({ species: e.target.value as WoodSpecies })
              }
            >
              {SPECIES_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="wb-gr">
            Lumber grade
          </label>
          <div className={shellClass}>
            <select
              id="wb-gr"
              className={`${inputClass} appearance-none`}
              value={input.grade}
              onChange={(e) => set({ grade: e.target.value as LumberGrade })}
            >
              {GRADE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="wb-sz">
            Beam size
          </label>
          <div className={shellClass}>
            <select
              id="wb-sz"
              className={`${inputClass} appearance-none`}
              value={input.size}
              onChange={(e) => set({ size: e.target.value as BeamSize })}
            >
              {(Object.keys(BEAM_SIZES) as BeamSize[]).map((k) => (
                <option key={k} value={k}>
                  {BEAM_SIZES[k].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Load and deflection details
        </p>
        <div>
          <label className={labelClass} htmlFor="wb-L">
            Beam span (L)
          </label>
          <div className={shellClass}>
            <input
              id="wb-L"
              className={inputClass}
              inputMode="decimal"
              value={input.spanM}
              onChange={(e) => set({ spanM: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>m</span>
          </div>
          {errors.spanM ? (
            <p className="mt-1 text-xs text-rose-600">{errors.spanM}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="wb-w">
            Uniformly distributed load (w)
          </label>
          <div className={shellClass}>
            <input
              id="wb-w"
              className={inputClass}
              inputMode="decimal"
              value={input.loadNpm}
              onChange={(e) => set({ loadNpm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>N/m</span>
          </div>
          {errors.loadNpm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.loadNpm}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="wb-div">
            Deflection limit criteria
          </label>
          <div className={shellClass}>
            <select
              id="wb-div"
              className={`${inputClass} appearance-none`}
              value={input.deflectionDivisor}
              onChange={(e) => set({ deflectionDivisor: e.target.value })}
            >
              {['240', '360', '480', '600', '720'].map((n) => (
                <option key={n} value={n}>
                  L/{n}
                </option>
              ))}
            </select>
          </div>
        </div>
        <Read
          label="Deflection due to loading (δ)"
          value={result ? result.deflectionCm.toFixed(4) : '—'}
          unit="cm"
        />
        <Read
          label="Maximum allowable deflection (δₘₐₓ)"
          value={result ? result.deflectionMaxCm.toFixed(4) : '—'}
          unit="cm"
        />
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showFactors}
            onChange={(e) => set({ showFactors: e.target.checked })}
          />
          Display reference design values and adjustment factors used
        </label>
        {input.showFactors && result ? (
          <p className="text-xs text-muted-foreground">
            Default dry/normal factors = 1.0 (Cd, Cm, Ct, CL, CF, Ci). Adjust in
            a full NDS worksheet for wet service, duration, size, etc.
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Allowable stresses (adjusted design values)
        </p>
        <Read
          label="Adjusted bending design value (Fb′)"
          value={result ? result.FbPrimeMpa.toFixed(3) : '—'}
          unit="MPa"
        />
        <Read
          label="Adjusted shear design value (Fv′)"
          value={result ? result.FvPrimeMpa.toFixed(3) : '—'}
          unit="MPa"
        />
        <Read
          label="Adjusted minimum modulus of elasticity (Emin′)"
          value={result ? result.EminPrimeMpa.toFixed(1) : '—'}
          unit="MPa"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Beam requirements due to the loading applied
        </p>
        <Read
          label="Required bending stress (fb)"
          value={result ? result.fbMpa.toFixed(3) : '—'}
          unit="MPa"
        />
        <Read
          label="Required shear stress (fv)"
          value={result ? result.fvMpa.toFixed(3) : '—'}
          unit="MPa"
        />
      </div>

      {result ? (
        <p
          className={`text-xs ${
            result.deflectionOk && result.bendingOk && result.shearOk
              ? 'text-emerald-700'
              : 'text-rose-600'
          }`}
        >
          {result.interpretation}
        </p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
