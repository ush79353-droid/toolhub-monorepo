'use client';

import type {
  AwgSize,
  BoxFillFieldErrors,
  BoxFillInput,
  BoxFillResult,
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

const AWG: AwgSize[] = ['18', '16', '14', '12', '10', '8', '6'];

interface Props {
  input: BoxFillInput;
  errors: BoxFillFieldErrors;
  result: BoxFillResult | null;
  onChange: (input: BoxFillInput) => void;
}

export function BoxFillForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BoxFillInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate electrical box fill volume allowances using NEC 2020 Article
        314.16(B). Educational estimate only.
      </p>

      <div>
        <label className={labelClass} htmlFor="bf-break">
          Display volume allowances and fill volumes of each component?
        </label>
        <select
          id="bf-break"
          className={selectClass}
          value={input.showBreakdown ? 'yes' : 'no'}
          onChange={(e) => set({ showBreakdown: e.target.value === 'yes' })}
        >
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="bf-cond">
          Number of conducting wires
        </label>
        <div className={shellClass}>
          <input
            id="bf-cond"
            className={inputClass}
            inputMode="numeric"
            value={input.conductorCount}
            onChange={(e) => set({ conductorCount: e.target.value })}
            aria-invalid={Boolean(errors.conductorCount)}
            autoComplete="off"
          />
        </div>
        {errors.conductorCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.conductorCount}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bf-lawg">
          Largest conducting wire size
        </label>
        <select
          id="bf-lawg"
          className={selectClass}
          value={input.largestConductorAwg}
          onChange={(e) =>
            set({ largestConductorAwg: e.target.value as AwgSize })
          }
        >
          {AWG.map((a) => (
            <option key={a} value={a}>
              {a} AWG
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bf-clamps">
            Internal clamps?
          </label>
          <select
            id="bf-clamps"
            className={selectClass}
            value={input.internalClamps ? 'yes' : 'no'}
            onChange={(e) =>
              set({ internalClamps: e.target.value === 'yes' })
            }
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="bf-support">
            Support fittings?
          </label>
          <select
            id="bf-support"
            className={selectClass}
            value={input.supportFittings ? 'yes' : 'no'}
            onChange={(e) =>
              set({ supportFittings: e.target.value === 'yes' })
            }
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="bf-dev">
          Number of devices
        </label>
        <div className={shellClass}>
          <input
            id="bf-dev"
            className={inputClass}
            inputMode="numeric"
            value={input.deviceCount}
            onChange={(e) => set({ deviceCount: e.target.value })}
            aria-invalid={Boolean(errors.deviceCount)}
            autoComplete="off"
          />
        </div>
        {errors.deviceCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.deviceCount}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bf-gnd">
          Number of grounding conductors
        </label>
        <div className={shellClass}>
          <input
            id="bf-gnd"
            className={inputClass}
            inputMode="numeric"
            value={input.groundingCount}
            onChange={(e) => set({ groundingCount: e.target.value })}
            aria-invalid={Boolean(errors.groundingCount)}
            autoComplete="off"
          />
        </div>
        {errors.groundingCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.groundingCount}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bf-gawg">
          Largest grounding wire size
        </label>
        <select
          id="bf-gawg"
          className={selectClass}
          value={input.largestGroundAwg}
          onChange={(e) =>
            set({ largestGroundAwg: e.target.value as AwgSize })
          }
        >
          {AWG.map((a) => (
            <option key={a} value={a}>
              {a} AWG
            </option>
          ))}
        </select>
      </div>

      {input.showBreakdown && result ? (
        <div className="rounded-lg border border-border px-3 py-2 text-sm">
          <div className={resultRowClass}>
            <span>Conductors</span>
            <span className="tabular-nums">{result.allowanceConductors}</span>
          </div>
          <div className={resultRowClass}>
            <span>Clamps</span>
            <span className="tabular-nums">{result.allowanceClamps}</span>
          </div>
          <div className={resultRowClass}>
            <span>Supports</span>
            <span className="tabular-nums">{result.allowanceSupports}</span>
          </div>
          <div className={resultRowClass}>
            <span>Devices</span>
            <span className="tabular-nums">{result.allowanceDevices}</span>
          </div>
          <div className={resultRowClass}>
            <span>Grounds</span>
            <span className="tabular-nums">{result.allowanceGrounds}</span>
          </div>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total volume allowance needed
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.totalAllowance : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total box fill volume
          </span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result
              ? `${result.volumeMm3.toLocaleString()} mm³ (${result.volumeIn3} in³)`
              : '—'}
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
