'use client';

import type {
  WainscotingFieldErrors,
  WainscotingInput,
  WainscotingResult,
  WainscotingType,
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
  input: WainscotingInput;
  errors: WainscotingFieldErrors;
  result: WainscotingResult | null;
  onChange: (input: WainscotingInput) => void;
}

export function WainscotingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<WainscotingInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Layout panel width, spacing, and height for wainscoting. Educational
        only.
      </p>

      <div>
        <label className={labelClass} htmlFor="wn-type">
          Wainscoting type
        </label>
        <div className={shellClass}>
          <select
            id="wn-type"
            className={`${inputClass} appearance-none`}
            value={input.type}
            onChange={(e) =>
              set({ type: e.target.value as WainscotingType })
            }
          >
            <option value="shadow-box">Shadow box</option>
            <option value="recessed">Recessed panel</option>
          </select>
        </div>
      </div>

      <p className="text-[13px] font-medium text-accent">Horizontal</p>
      {(
        [
          ['wallLengthM', 'Wall length (L)', 'm'],
          ['panels', 'Number of panels', ''],
          ['spacingCm', 'Spacing of panels (s)', 'cm'],
          ['panelWidthCm', 'Width of the panels (w)', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`wn-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`wn-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              autoComplete="off"
            />
            {unit ? <span className={unitClass}>{unit}</span> : null}
          </div>
        </div>
      ))}
      {input.type === 'recessed' ? (
        <div>
          <label className={labelClass} htmlFor="wn-end">
            End margin
          </label>
          <div className={shellClass}>
            <input
              id="wn-end"
              className={inputClass}
              inputMode="decimal"
              value={input.endMarginCm}
              onChange={(e) => set({ endMarginCm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
        </div>
      ) : null}

      <p className="text-[13px] font-medium text-accent">Vertical</p>
      {(
        [
          ['chairRailHeightCm', 'Chair rail height (H)', 'cm'],
          ['capDepthCm', 'Depth of cap moulding (c)', 'cm'],
          ['topMarginCm', 'Top rail margin (t)', 'cm'],
          ['bottomMarginCm', 'Bottom rail margin (br)', 'cm'],
          ['baseboardCm', 'Baseboard depth (b)', 'cm'],
          ['panelHeightCm', 'Height of panels (h)', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`wn-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`wn-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
          </div>
        </div>
      ))}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Panel width</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.panelWidthCm} cm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Panel height</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.panelHeightCm} cm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Spacing</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.spacingCm} cm` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
