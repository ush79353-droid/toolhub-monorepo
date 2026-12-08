'use client';

import type {
  PottingSoilFieldErrors,
  PottingSoilInput,
  PottingSoilResult,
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
const radioRow = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: PottingSoilInput;
  errors: PottingSoilFieldErrors;
  result: PottingSoilResult | null;
  onChange: (input: PottingSoilInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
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
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function PottingSoilForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PottingSoilInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Shape</legend>
          <div className={radioRow}>
            {(
              [
                ['rectangular', 'Rectangular'],
                ['round', 'Round'],
                ['flowerPot', 'Flower pot (truncated cone)'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="potShape"
                  checked={input.shape === value}
                  onChange={() => set({ shape: value })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.shape === 'rectangular' ? (
          <>
            <Num
              id="pt-l"
              label="Length"
              value={input.lengthCm}
              unit="cm"
              error={errors.lengthCm}
              onChange={(v) => set({ lengthCm: v })}
            />
            <Num
              id="pt-w"
              label="Width"
              value={input.widthCm}
              unit="cm"
              error={errors.widthCm}
              onChange={(v) => set({ widthCm: v })}
            />
          </>
        ) : null}

        {input.shape === 'round' ? (
          <Num
            id="pt-d"
            label="Diameter"
            value={input.diameterCm}
            unit="cm"
            error={errors.diameterCm}
            onChange={(v) => set({ diameterCm: v })}
          />
        ) : null}

        {input.shape === 'flowerPot' ? (
          <>
            <Num
              id="pt-top"
              label="Top diameter"
              value={input.topDiameterCm}
              unit="cm"
              error={errors.topDiameterCm}
              onChange={(v) => set({ topDiameterCm: v })}
            />
            <Num
              id="pt-bot"
              label="Bottom diameter"
              value={input.bottomDiameterCm}
              unit="cm"
              error={errors.bottomDiameterCm}
              onChange={(v) => set({ bottomDiameterCm: v })}
            />
          </>
        ) : null}

        <Num
          id="pt-depth"
          label="Depth"
          value={input.depthCm}
          unit="cm"
          error={errors.depthCm}
          onChange={(v) => set({ depthCm: v })}
        />
        <Num
          id="pt-qty"
          label="Quantity"
          value={input.quantity}
          unit=""
          error={errors.quantity}
          onChange={(v) => set({ quantity: v })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Volume of soil needed</p>
          <div className={readClass}>{result ? `${result.volumeL} L` : '—'}</div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
