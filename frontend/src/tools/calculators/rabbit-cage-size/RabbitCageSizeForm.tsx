'use client';

import {
  RABBIT_PRESETS,
  type RabbitCageSizeFieldErrors,
  type RabbitCageSizeInput,
  type RabbitCageSizeResult,
  type RabbitSizeMode,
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
  input: RabbitCageSizeInput;
  errors: RabbitCageSizeFieldErrors;
  result: RabbitCageSizeResult | null;
  onChange: (input: RabbitCageSizeInput) => void;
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
  error,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  disabled?: boolean;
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
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          cm
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function RabbitCageSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const setMode = (mode: RabbitSizeMode) => {
    if (mode === 'custom') {
      onChange({ ...input, mode });
      return;
    }
    const p = RABBIT_PRESETS[mode];
    onChange({
      mode,
      hopCm: String(p.hopCm),
      widthCm: String(p.widthCm),
      heightCm: String(p.heightCm),
    });
  };

  const custom = input.mode === 'custom';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Rabbit size (metric)</legend>
          <div className={radioRow}>
            {(
              [
                ['small', 'Small'],
                ['large', 'Large'],
                ['custom', 'Enter custom rabbit measurements'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="rabbitSize"
                  checked={input.mode === value}
                  onChange={() => setMode(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <Num
          id="rc-hop"
          label="One hop distance"
          value={input.hopCm}
          error={errors.hopCm}
          disabled={!custom}
          onChange={(hopCm) => onChange({ ...input, hopCm, mode: 'custom' })}
        />
        <Num
          id="rc-w"
          label="Rabbit width"
          value={input.widthCm}
          error={errors.widthCm}
          disabled={!custom}
          onChange={(widthCm) =>
            onChange({ ...input, widthCm, mode: 'custom' })
          }
        />
        <Num
          id="rc-h"
          label="Rabbit height"
          value={input.heightCm}
          error={errors.heightCm}
          disabled={!custom}
          onChange={(heightCm) =>
            onChange({ ...input, heightCm, mode: 'custom' })
          }
        />
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Minimum cage dimensions for one rabbit
        </h3>
        <div>
          <p className={labelClass}>Length</p>
          <div className={readClass}>
            {result ? `${result.lengthCm} cm` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Width</p>
          <div className={readClass}>
            {result ? `${result.widthCm} cm` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Height</p>
          <div className={readClass}>
            {result ? `${result.heightCm} cm` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            {result ? `${result.areaM2} m²` : '—'}
          </div>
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
