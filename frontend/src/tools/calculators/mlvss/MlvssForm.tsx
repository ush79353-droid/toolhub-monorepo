'use client';

import type {
  MlvssFieldErrors,
  MlvssInput,
  MlvssMethod,
  MlvssResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: MlvssInput;
  errors: MlvssFieldErrors;
  result: MlvssResult | null;
  onChange: (input: MlvssInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function NumField({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function MlvssForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<MlvssInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">Method</legend>
        <div className="flex flex-wrap gap-4 text-sm text-accent">
          {(
            [
              ['laboratory', 'Laboratory'],
              ['industrial', 'Industrial'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="mlvss-method"
                checked={input.method === value}
                onChange={() => set({ method: value as MlvssMethod })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.method === 'laboratory' ? (
        <>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Mixed liquor suspended solids
            </h3>
            <NumField
              id="mlss-v"
              label="Sample volume"
              value={input.mlssSampleDm3}
              unit="dm³"
              error={errors.mlssSampleDm3}
              onChange={(v) => set({ mlssSampleDm3: v })}
            />
            <NumField
              id="mlss-f"
              label="Weight of filter paper"
              value={input.mlssFilterG}
              unit="g"
              error={errors.mlssFilterG}
              onChange={(v) => set({ mlssFilterG: v })}
            />
            <NumField
              id="mlss-fr"
              label="Weight of filter paper + residue"
              value={input.mlssFilterResidueG}
              unit="g"
              error={errors.mlssFilterResidueG}
              onChange={(v) => set({ mlssFilterResidueG: v })}
            />
            <div>
              <p className={labelClass}>MLSS</p>
              <div className={readClass}>
                {result?.mlssGL != null ? `${result.mlssGL} g/L` : '—'}
              </div>
            </div>
          </div>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Fixed solids</h3>
            <NumField
              id="fs-v"
              label="Sample volume"
              value={input.fsSampleDm3}
              unit="dm³"
              error={errors.fsSampleDm3}
              onChange={(v) => set({ fsSampleDm3: v })}
            />
            <NumField
              id="fs-c"
              label="Weight of crucible"
              value={input.fsCrucibleG}
              unit="g"
              error={errors.fsCrucibleG}
              onChange={(v) => set({ fsCrucibleG: v })}
            />
            <NumField
              id="fs-a"
              label="Weight of crucible + ash"
              value={input.fsCrucibleAshG}
              unit="g"
              error={errors.fsCrucibleAshG}
              onChange={(v) => set({ fsCrucibleAshG: v })}
            />
            <div>
              <p className={labelClass}>Fixed solids</p>
              <div className={readClass}>
                {result?.fixedSolidsGL != null
                  ? `${result.fixedSolidsGL} g/L`
                  : '—'}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Industrial F/M estimate
          </h3>
          <NumField
            id="cod-u"
            label="Average untreated influent COD"
            value={input.untreatedCodMgL}
            unit="mg/L"
            error={errors.untreatedCodMgL}
            onChange={(v) => set({ untreatedCodMgL: v })}
          />
          <NumField
            id="cod-p"
            label="Average primary treated COD removed"
            value={input.primaryTreatedCodMgL}
            unit="mg/L"
            error={errors.primaryTreatedCodMgL}
            onChange={(v) => set({ primaryTreatedCodMgL: v })}
          />
          <NumField
            id="flow"
            label="Flow"
            value={input.flowMgd}
            unit="MGD"
            error={errors.flowMgd}
            onChange={(v) => set({ flowMgd: v })}
          />
          <NumField
            id="fm"
            label="F/M ratio"
            value={input.fMRatio}
            unit="—"
            error={errors.fMRatio}
            onChange={(v) => set({ fMRatio: v })}
          />
          <NumField
            id="len"
            label="Aeration basin length"
            value={input.lengthFt}
            unit="ft"
            error={errors.lengthFt}
            onChange={(v) => set({ lengthFt: v })}
          />
          <NumField
            id="wid"
            label="Aeration basin width"
            value={input.widthFt}
            unit="ft"
            error={errors.widthFt}
            onChange={(v) => set({ widthFt: v })}
          />
          <NumField
            id="swd"
            label="Side wall depth"
            value={input.sideWallDepthFt}
            unit="ft"
            error={errors.sideWallDepthFt}
            onChange={(v) => set({ sideWallDepthFt: v })}
          />
          <NumField
            id="fb"
            label="Free board"
            value={input.freeBoardFt}
            unit="ft"
            error={errors.freeBoardFt}
            onChange={(v) => set({ freeBoardFt: v })}
          />
        </div>
      )}

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>MLVSS (conc.)</p>
          <div className={readClass}>
            {result ? `${result.mlvssMgL} mg/L` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
        ) : null}
      </div>
    </div>
  );
}
