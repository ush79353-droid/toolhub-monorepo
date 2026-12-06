'use client';

import {
  PIPE_MATERIAL_DENSITY_G_CM3,
  PIPE_MATERIAL_LABELS,
  type PipeMaterialId,
  type PipeWeightFieldErrors,
  type PipeWeightInput,
  type PipeWeightResult,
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
  input: PipeWeightInput;
  errors: PipeWeightFieldErrors;
  result: PipeWeightResult | null;
  onChange: (input: PipeWeightInput) => void;
}

export function PipeWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PipeWeightInput>) =>
    onChange({ ...input, ...patch });

  const setMaterial = (material: PipeMaterialId) => {
    if (material === 'custom') {
      set({ material });
      return;
    }
    set({
      material,
      densityGCm3: String(PIPE_MATERIAL_DENSITY_G_CM3[material]),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Hollow-cylinder pipe weight. Mild steel default 7.88 g/cm³. Enter Do and
        wall thickness (or Di). Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="pw-mat">
          Pipe material
        </label>
        <select
          id="pw-mat"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.material}
          onChange={(e) => setMaterial(e.target.value as PipeMaterialId)}
        >
          {(Object.keys(PIPE_MATERIAL_LABELS) as PipeMaterialId[]).map((id) => (
            <option key={id} value={id}>
              {PIPE_MATERIAL_LABELS[id]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-dens">
          Material density
        </label>
        <div className={shellClass}>
          <input
            id="pw-dens"
            className={inputClass}
            inputMode="decimal"
            value={input.densityGCm3}
            disabled={input.material !== 'custom'}
            onChange={(e) => set({ densityGCm3: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>g/cm³</span>
        </div>
        {errors.densityGCm3 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.densityGCm3}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-do">
          Outer diameter (Do)
        </label>
        <div className={shellClass}>
          <input
            id="pw-do"
            className={inputClass}
            inputMode="decimal"
            value={input.outerDiameterCm}
            onChange={(e) => set({ outerDiameterCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.outerDiameterCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.outerDiameterCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-t">
          Wall thickness (t)
        </label>
        <div className={shellClass}>
          <input
            id="pw-t"
            className={inputClass}
            inputMode="decimal"
            value={input.wallThicknessCm}
            onChange={(e) => set({ wallThicknessCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.wallThicknessCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wallThicknessCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-di">
          Inner diameter (Di, optional)
        </label>
        <div className={shellClass}>
          <input
            id="pw-di"
            className={inputClass}
            inputMode="decimal"
            value={input.innerDiameterCm}
            onChange={(e) => set({ innerDiameterCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.innerDiameterCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.innerDiameterCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="pw-l">
          Length
        </label>
        <div className={shellClass}>
          <input
            id="pw-l"
            className={inputClass}
            inputMode="decimal"
            value={input.lengthM}
            onChange={(e) => set({ lengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.lengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.lengthM}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumeCm3} cm³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Linear density</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.linearDensityKgM} kg/m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Weight / pipe</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.weightPerPipeKg} kg` : '—'}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => set({ showMultiple: !input.showMultiple })}
          aria-expanded={input.showMultiple}
        >
          Multiple quantity of pipes
          <span className="text-xs text-muted-foreground">
            {input.showMultiple ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.showMultiple ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <div>
              <label className={labelClass} htmlFor="pw-q">
                Quantity
              </label>
              <div className={shellClass}>
                <input
                  id="pw-q"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.quantity}
                  onChange={(e) => set({ quantity: e.target.value })}
                  autoComplete="off"
                />
              </div>
              {errors.quantity ? (
                <p className="mt-1 text-xs text-rose-600">{errors.quantity}</p>
              ) : null}
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Total weight</span>
              <span className="tabular-nums text-accent">
                {result ? `${result.totalWeightKg} kg` : '—'}
              </span>
            </div>
          </div>
        ) : null}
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
