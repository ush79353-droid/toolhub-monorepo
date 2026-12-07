'use client';

import type {
  MiterAngleFieldErrors,
  MiterAngleInput,
  MiterAngleResult,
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
  input: MiterAngleInput;
  errors: MiterAngleFieldErrors;
  result: MiterAngleResult | null;
  onChange: (input: MiterAngleInput) => void;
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
      <label className={labelClass} htmlFor={`ma-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ma-${id}`}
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

export function MiterAngleForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<MiterAngleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni unequal-width miter: narrower angle =
        arctan(n·sinθ/(m+n·cosθ)); wider = θ − narrower. α is board A, β is
        board B. Saw setting ≈ |90° − miter|.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Joint and board details
        </p>
        <Field
          id="theta"
          label="Joint angle (θ)"
          unit="°"
          value={input.jointAngleDeg}
          error={errors.jointAngleDeg}
          onChange={(jointAngleDeg) => set({ jointAngleDeg })}
        />
        <Field
          id="a"
          label="Width of board A"
          unit="cm"
          value={input.widthACm}
          error={errors.widthACm}
          onChange={(widthACm) => set({ widthACm })}
        />
        <Field
          id="b"
          label="Width of board B"
          unit="cm"
          value={input.widthBCm}
          error={errors.widthBCm}
          onChange={(widthBCm) => set({ widthBCm })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Output values</p>
        <div>
          <p className={labelClass}>Miter angle α (board A)</p>
          <div className={readClass}>
            <span>{result ? result.alphaDeg.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">°</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Miter angle β (board B)</p>
          <div className={readClass}>
            <span>{result ? result.betaDeg.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">°</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Miter saw setting for α</p>
          <div className={readClass}>
            <span>{result ? result.sawAlphaDeg.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">°</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Miter saw setting for β</p>
          <div className={readClass}>
            <span>{result ? result.sawBetaDeg.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">°</span>
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
