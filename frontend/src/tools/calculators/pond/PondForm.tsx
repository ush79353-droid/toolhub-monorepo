'use client';

import type {
  PondFieldErrors,
  PondInput,
  PondResult,
  PondShape,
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
  input: PondInput;
  errors: PondFieldErrors;
  result: PondResult | null;
  onChange: (input: PondInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`pond-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`pond-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function PondForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PondInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni pond size, volume (litres), and liner sheet = plan + 2(depth +
        overlap). Overlap defaults to 0.5 m. Underlayment matches liner.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Pond details</p>
        <div>
          <label className={labelClass} htmlFor="pond-shape">
            Shape
          </label>
          <select
            id="pond-shape"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
            value={input.shape}
            onChange={(e) => set({ shape: e.target.value as PondShape })}
          >
            <option value="rectangle">Rectangle</option>
            <option value="circle">Circle</option>
            <option value="oval">Oval</option>
          </select>
        </div>
        {input.shape === 'circle' ? (
          <Field
            id="diam"
            label="Diameter"
            unit="m"
            value={input.diameterM}
            error={errors.diameterM}
            onChange={(diameterM) => set({ diameterM })}
          />
        ) : (
          <>
            <Field
              id="L"
              label="Length (L)"
              unit="m"
              value={input.lengthM}
              error={errors.lengthM}
              onChange={(lengthM) => set({ lengthM })}
            />
            <Field
              id="W"
              label="Width (W)"
              unit="m"
              value={input.widthM}
              error={errors.widthM}
              onChange={(widthM) => set({ widthM })}
            />
          </>
        )}
        <Field
          id="d"
          label="Depth (d)"
          unit="m"
          value={input.depthM}
          error={errors.depthM}
          onChange={(depthM) => set({ depthM })}
        />
        <div>
          <p className={labelClass}>Pond size</p>
          <div className={readClass}>
            <span>{result ? result.pondAreaM2.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Pond volume</p>
          <div className={readClass}>
            <span>{result ? result.volumeL.toFixed(2) : '—'}</span>
            <span className="text-xs text-muted-foreground">L</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Liner details</p>
        <Field
          id="O"
          label="Overlap width (O)"
          unit="m"
          value={input.overlapM}
          error={errors.overlapM}
          onChange={(overlapM) => set({ overlapM })}
        />
        <div>
          <p className={labelClass}>Liner width (Wₗ)</p>
          <div className={readClass}>
            <span>{result ? result.linerWidthM.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">m</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Liner length (Lₗ)</p>
          <div className={readClass}>
            <span>{result ? result.linerLengthM.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">m</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Liner area</p>
          <div className={readClass}>
            <span>{result ? result.linerAreaM2.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">m²</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Underlayment uses the same dimensions as the liner.
        </p>
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Liner cost
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="lp"
            label="Price per m² of liner"
            unit="/m²"
            value={input.linerPricePerM2}
            error={errors.linerPricePerM2}
            onChange={(linerPricePerM2) => set({ linerPricePerM2 })}
          />
          <div>
            <p className={labelClass}>Liner cost</p>
            <div className={readClass}>
              <span>
                {result?.linerCost == null ? '—' : result.linerCost.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </details>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Water cost
        </summary>
        <div className="mt-3 space-y-3">
          <Field
            id="wp"
            label="Price per litre"
            unit="/L"
            value={input.waterPricePerL}
            error={errors.waterPricePerL}
            onChange={(waterPricePerL) => set({ waterPricePerL })}
          />
          <div>
            <p className={labelClass}>Water cost</p>
            <div className={readClass}>
              <span>
                {result?.waterCost == null ? '—' : result.waterCost.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </details>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
