'use client';

import { TRADE_OPTIONS } from './calculation';
import type {
  AngleSide,
  AngleSideInput,
  JunctionBoxFieldErrors,
  JunctionBoxInput,
  JunctionBoxResult,
  TradeSizeKey,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

const SIDES: { key: AngleSide; label: string }[] = [
  { key: 'left', label: 'left' },
  { key: 'right', label: 'right' },
  { key: 'top', label: 'top' },
  { key: 'bottom', label: 'bottom' },
];

interface Props {
  input: JunctionBoxInput;
  errors: JunctionBoxFieldErrors;
  result: JunctionBoxResult | null;
  onChange: (input: JunctionBoxInput) => void;
}

function TradeSelect({
  id,
  value,
  onChange,
  allowEmptyLabel,
}: {
  id: string;
  value: TradeSizeKey;
  onChange: (v: TradeSizeKey) => void;
  allowEmptyLabel: string;
}) {
  return (
    <select
      id={id}
      className={selectClass}
      value={value}
      onChange={(e) => onChange(e.target.value as TradeSizeKey)}
    >
      <option value="">{allowEmptyLabel}</option>
      {TRADE_OPTIONS.map((t) => (
        <option key={t.key} value={t.key}>
          {t.label}
        </option>
      ))}
    </select>
  );
}

function AngleSideEditor({
  sideKey,
  side,
  onChange,
}: {
  sideKey: AngleSide;
  side: AngleSideInput;
  onChange: (side: AngleSideInput) => void;
}) {
  if (!side.enabled) return null;
  return (
    <div className="space-y-3 rounded-lg border border-border p-3">
      <div>
        <label className={labelClass} htmlFor={`jb-rows-${sideKey}`}>
          Rows on {sideKey}
        </label>
        <select
          id={`jb-rows-${sideKey}`}
          className={selectClass}
          value={side.rowCount}
          onChange={(e) =>
            onChange({
              ...side,
              rowCount: Number(e.target.value) as 1 | 2 | 3,
            })
          }
        >
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
        </select>
      </div>
      {Array.from({ length: side.rowCount }, (_, i) => {
        const row = side.rows[i]!;
        return (
          <div key={i} className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Row {i + 1}
            </p>
            <TradeSelect
              id={`jb-${sideKey}-r${i}-largest`}
              value={row.largest}
              allowEmptyLabel="Largest conduit — Select"
              onChange={(largest) => {
                const rows = [...side.rows] as AngleSideInput['rows'];
                rows[i] = { ...row, largest };
                onChange({ ...side, rows });
              }}
            />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {row.additional.map((a, j) => (
                <TradeSelect
                  key={j}
                  id={`jb-${sideKey}-r${i}-a${j}`}
                  value={a}
                  allowEmptyLabel={`Extra ${j + 1}`}
                  onChange={(val) => {
                    const additional = [...row.additional];
                    additional[j] = val;
                    const rows = [...side.rows] as AngleSideInput['rows'];
                    rows[i] = { ...row, additional };
                    onChange({ ...side, rows });
                  }}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function JunctionBoxSizingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<JunctionBoxInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Size pull/junction boxes using NEC 2020 Art. 314.28 trade-size rules.
        Educational estimate only.
      </p>

      <div>
        <label className={labelClass} htmlFor="jb-h">
          Largest conduit — horizontal straight pulls
        </label>
        <TradeSelect
          id="jb-h"
          value={input.straightHorizontal}
          allowEmptyLabel="Select"
          onChange={(straightHorizontal) => set({ straightHorizontal })}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="jb-v">
          Largest conduit — vertical straight pulls
        </label>
        <TradeSelect
          id="jb-v"
          value={input.straightVertical}
          allowEmptyLabel="Select"
          onChange={(straightVertical) => set({ straightVertical })}
        />
      </div>

      <div>
        <p className={labelClass}>Angle pulls from the box&apos;s…</p>
        <div className="flex flex-wrap gap-3 text-sm text-accent">
          {SIDES.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={input[key].enabled}
                onChange={(e) =>
                  set({
                    [key]: { ...input[key], enabled: e.target.checked },
                  })
                }
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      {SIDES.map(({ key }) => (
        <AngleSideEditor
          key={key}
          sideKey={key}
          side={input[key]}
          onChange={(side) => set({ [key]: side })}
        />
      ))}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">
          Recommended junction box size
        </p>
        {result ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Min. internal width (horizontal)
              </span>
              <span className="text-base font-semibold tabular-nums text-accent">
                {result.minLengthIn} in ({result.minLengthMm} mm)
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Min. internal height (vertical)
              </span>
              <span className="text-base font-semibold tabular-nums text-accent">
                {result.minHeightIn} in ({result.minHeightMm} mm)
              </span>
            </div>
          </>
        ) : (
          <p className="py-2 text-sm text-muted-foreground">
            Please expect results here after selecting the size of the conduits
            attached to your junction box.
          </p>
        )}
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
