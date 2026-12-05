'use client';

import Link from 'next/link';
import {
  GUIDANCE_NOTE,
  type BatteryChemistry,
  type BatterySizeInput,
  type BatterySizeResult,
  type BsFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: BatterySizeInput;
  errors: BsFieldErrors;
  result: BatterySizeResult | null;
  onChange: (next: BatterySizeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BatterySizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<BatterySizeInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className="text-xs text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/battery-life-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Life Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/battery-capacity-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Capacity Calculator
          </Link>
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bs-load">
          Application load
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="bs-load"
            className={inputClass}
            value={input.applicationLoad}
            onChange={(e) => patch({ applicationLoad: e.target.value })}
            inputMode="decimal"
            placeholder="120"
          />
          <span className="text-sm text-muted-foreground">W</span>
        </div>
        <FieldError message={errors.applicationLoad} />
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Battery type</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bs-type"
              checked={input.batteryType === 'lead-acid'}
              onChange={() =>
                patch({ batteryType: 'lead-acid' as BatteryChemistry })
              }
              className="accent-primary"
            />
            Lead-acid
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bs-type"
              checked={input.batteryType === 'lithium-ion'}
              onChange={() =>
                patch({ batteryType: 'lithium-ion' as BatteryChemistry })
              }
              className="accent-primary"
            />
            Lithium-ion
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bs-v">
          Voltage
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="bs-v"
            className={inputClass}
            value={input.voltage}
            onChange={(e) => patch({ voltage: e.target.value })}
            inputMode="decimal"
            placeholder="12"
          />
          <span className="text-sm text-muted-foreground">V</span>
        </div>
        <FieldError message={errors.voltage} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bs-t">
          Required duration
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="bs-t"
            className={inputClass}
            value={input.requiredDuration}
            onChange={(e) => patch({ requiredDuration: e.target.value })}
            inputMode="decimal"
            placeholder="5"
          />
          <span className="text-sm text-muted-foreground">h</span>
        </div>
        <FieldError message={errors.requiredDuration} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bs-q">
          Remaining charge (reserve)
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="bs-q"
            className={inputClass}
            value={input.remainingCharge}
            onChange={(e) => patch({ remainingCharge: e.target.value })}
            inputMode="decimal"
            placeholder="20"
          />
          <span className="text-sm text-muted-foreground">%</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Percentage of charge that should remain unused (Q). Usable discharge
          = 100 − Q.
        </p>
        <FieldError message={errors.remainingCharge} />
      </div>

      <div className={outClass}>
        <label className={labelClass} htmlFor="bs-i">
          Load current
        </label>
        <input
          id="bs-i"
          className={resultInputClass}
          value={result?.displayLoadCurrent ?? ''}
          readOnly
          disabled
        />
        <p className="mt-1 text-xs text-muted-foreground">
          I = P / V (amperes)
        </p>
      </div>

      <div className={outClass}>
        <label className={labelClass} htmlFor="bs-bn">
          Required capacity (Bn)
        </label>
        <input
          id="bs-bn"
          className={resultInputClass}
          value={result?.displayRequiredAh ?? ''}
          readOnly
          disabled
        />
        {result ? (
          <div className="mt-2 space-y-1 text-xs text-muted-foreground">
            <p className="font-mono text-[11px]">{result.formulaLabel}</p>
            <p>
              Ideal (no reserve): {result.idealCapacityAh} Ah · Usable
              discharge: {result.usableDischargePercent}%
            </p>
            <p>{result.explanation}</p>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bs-nom">
          Known nominal capacity (optional)
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="bs-nom"
            className={inputClass}
            value={input.nominalCapacity}
            onChange={(e) => patch({ nominalCapacity: e.target.value })}
            inputMode="decimal"
            placeholder="e.g. 100"
          />
          <span className="text-sm text-muted-foreground">Ah</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          If set, also shows remaining Ah treating the % field as SOC on that
          pack: Remaining = Nominal × % / 100.
        </p>
        <FieldError message={errors.nominalCapacity} />
        {result?.remainingCapacityAh != null ? (
          <p className="mt-2 text-sm text-accent">
            Remaining on pack:{' '}
            <span className="font-semibold tabular-nums">
              {result.remainingCapacityAh} Ah
            </span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
