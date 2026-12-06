'use client';

import {
  BOLT_K,
  LUBE_PCT,
  type BoltPreset,
  type BoltTorqueFieldErrors,
  type BoltTorqueInput,
  type BoltTorqueResult,
  type LubePreset,
  type SolveMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: BoltTorqueInput;
  errors: BoltTorqueFieldErrors;
  result: BoltTorqueResult | null;
  onChange: (input: BoltTorqueInput) => void;
}

export function BoltTorqueForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BoltTorqueInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Approximate tightening torque from clamping force (or the reverse)
        using T = K F d (1 − l/100).
      </p>

      <div>
        <label className={labelClass} htmlFor="bt-bolt">
          Bolt type
        </label>
        <select
          id="bt-bolt"
          className={selectClass}
          value={input.boltPreset}
          onChange={(e) => {
            const boltPreset = e.target.value as BoltPreset;
            set({
              boltPreset,
              kValue:
                boltPreset === 'custom-k'
                  ? input.kValue
                  : String(BOLT_K[boltPreset]),
            });
          }}
        >
          <option value="mild-steel-dry">Mild-steel, dry</option>
          <option value="mild-steel-zinc">Mild-steel, zinc-plated</option>
          <option value="custom-k">Custom K</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="bt-k">
          Constant K
        </label>
        <div className={shellClass}>
          <input
            id="bt-k"
            className={inputClass}
            inputMode="decimal"
            value={input.kValue}
            disabled={input.boltPreset !== 'custom-k'}
            onChange={(e) => set({ kValue: e.target.value })}
            aria-invalid={Boolean(errors.kValue)}
            autoComplete="off"
          />
        </div>
        {errors.kValue ? (
          <p className="mt-1 text-xs text-rose-600">{errors.kValue}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bt-d">
          Diameter d (mm)
        </label>
        <div className={shellClass}>
          <input
            id="bt-d"
            className={inputClass}
            inputMode="decimal"
            value={input.diameterMm}
            onChange={(e) => set({ diameterMm: e.target.value })}
            aria-invalid={Boolean(errors.diameterMm)}
            autoComplete="off"
          />
        </div>
        {errors.diameterMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.diameterMm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bt-lube">
          Lubricant
        </label>
        <select
          id="bt-lube"
          className={selectClass}
          value={input.lubePreset}
          onChange={(e) => {
            const lubePreset = e.target.value as LubePreset;
            set({
              lubePreset,
              lubePercent:
                lubePreset === 'custom-l'
                  ? input.lubePercent
                  : String(LUBE_PCT[lubePreset]),
            });
          }}
        >
          <option value="none">No lubricant</option>
          <option value="sae30">SAE 30 oil</option>
          <option value="custom-l">Custom lubrication factor</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="bt-l">
          Lubrication factor l (%)
        </label>
        <div className={shellClass}>
          <input
            id="bt-l"
            className={inputClass}
            inputMode="decimal"
            value={input.lubePercent}
            disabled={input.lubePreset !== 'custom-l'}
            onChange={(e) => set({ lubePercent: e.target.value })}
            aria-invalid={Boolean(errors.lubePercent)}
            autoComplete="off"
          />
        </div>
        {errors.lubePercent ? (
          <p className="mt-1 text-xs text-rose-600">{errors.lubePercent}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bt-mode">
          Solve for
        </label>
        <select
          id="bt-mode"
          className={selectClass}
          value={input.solveMode}
          onChange={(e) =>
            set({ solveMode: e.target.value as SolveMode })
          }
        >
          <option value="torque-from-force">Torque from clamping force</option>
          <option value="force-from-torque">Clamping force from torque</option>
        </select>
      </div>

      {input.solveMode === 'torque-from-force' ? (
        <div>
          <label className={labelClass} htmlFor="bt-f">
            Clamping force F (N)
          </label>
          <div className={shellClass}>
            <input
              id="bt-f"
              className={inputClass}
              inputMode="decimal"
              value={input.forceN}
              onChange={(e) => set({ forceN: e.target.value })}
              aria-invalid={Boolean(errors.forceN)}
              autoComplete="off"
            />
          </div>
          {errors.forceN ? (
            <p className="mt-1 text-xs text-rose-600">{errors.forceN}</p>
          ) : null}
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="bt-t">
            Torque T (N·m)
          </label>
          <div className={shellClass}>
            <input
              id="bt-t"
              className={inputClass}
              inputMode="decimal"
              value={input.torqueNm}
              onChange={(e) => set({ torqueNm: e.target.value })}
              aria-invalid={Boolean(errors.torqueNm)}
              autoComplete="off"
            />
          </div>
          {errors.torqueNm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.torqueNm}</p>
          ) : null}
        </div>
      )}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Torque T</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.torqueNm} N·m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Clamping force F</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? `${result.forceN} N` : '—'}
          </span>
        </div>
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
