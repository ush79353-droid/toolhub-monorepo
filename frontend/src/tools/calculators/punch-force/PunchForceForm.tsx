'use client';

import {
  MATERIAL_OPTIONS,
  MATERIAL_SHEAR_MPA,
  type PunchForceFieldErrors,
  type PunchForceInput,
  type PunchForceResult,
  type PunchMaterialKey,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: PunchForceInput;
  errors: PunchForceFieldErrors;
  result: PunchForceResult | null;
  onChange: (input: PunchForceInput) => void;
}

export function PunchForceForm({ input, errors, result, onChange }: Props) {
  const setMaterial = (material: PunchMaterialKey) => {
    if (material === 'custom') {
      onChange({ ...input, material, shearMpa: input.shearMpa || '' });
      return;
    }
    onChange({
      ...input,
      material,
      shearMpa: String(MATERIAL_SHEAR_MPA[material]),
    });
  };

  const set = (patch: Partial<PunchForceInput>) =>
    onChange({ ...input, ...patch });

  const shearLocked = input.material !== 'custom';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate punching force from hole perimeter, thickness, and shear
        strength. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="pf-perimeter">
          Perimeter (P)
        </label>
        <div className={shellClass}>
          <input
            id="pf-perimeter"
            className={inputClass}
            inputMode="decimal"
            value={input.perimeterMm}
            onChange={(e) => set({ perimeterMm: e.target.value })}
            aria-invalid={Boolean(errors.perimeterMm)}
            autoComplete="off"
          />
          <span className={unitClass}>mm</span>
        </div>
        {errors.perimeterMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.perimeterMm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="pf-thickness">
          Thickness (t)
        </label>
        <div className={shellClass}>
          <input
            id="pf-thickness"
            className={inputClass}
            inputMode="decimal"
            value={input.thicknessMm}
            onChange={(e) => set({ thicknessMm: e.target.value })}
            aria-invalid={Boolean(errors.thicknessMm)}
            autoComplete="off"
          />
          <span className={unitClass}>mm</span>
        </div>
        {errors.thicknessMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thicknessMm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="pf-material">
          Material
        </label>
        <div className={shellClass}>
          <select
            id="pf-material"
            className={`${inputClass} appearance-none`}
            value={input.material}
            onChange={(e) =>
              setMaterial(e.target.value as PunchMaterialKey)
            }
          >
            {MATERIAL_OPTIONS.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="pf-shear">
          Shear strength (S)
        </label>
        <div className={shellClass}>
          <input
            id="pf-shear"
            className={inputClass}
            inputMode="decimal"
            value={input.shearMpa}
            onChange={(e) =>
              set({ material: 'custom', shearMpa: e.target.value })
            }
            readOnly={shearLocked}
            aria-invalid={Boolean(errors.shearMpa)}
            autoComplete="off"
          />
          <span className={unitClass}>MPa</span>
        </div>
        {errors.shearMpa ? (
          <p className="mt-1 text-xs text-rose-600">{errors.shearMpa}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Punching force (F)
          </span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.forceN} N` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Force (kN)</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.forceKN} kN` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
