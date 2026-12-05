'use client';

import {
  GUIDANCE_NOTE,
  MAX_DIAMETER,
  type CellKind,
  type McFieldErrors,
  type MinecraftCircleInput,
  type MinecraftCircleResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm text-muted-foreground';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

const CELL_COLORS: Record<CellKind, string> = {
  empty: 'bg-[#f0f0f0]',
  ring: 'bg-[#3b82f6]',
  interior: 'bg-[#6b7280]',
};

interface Props {
  input: MinecraftCircleInput;
  errors: McFieldErrors;
  result: MinecraftCircleResult | null;
  onChange: (next: MinecraftCircleInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

function CircleGrid({ result }: { result: MinecraftCircleResult }) {
  const d = result.diameter;
  const cellPx = Math.max(4, Math.min(18, Math.floor(280 / d)));

  return (
    <div className="mt-3 overflow-x-auto">
      <div
        className="mx-auto inline-grid border border-[#1f2937]"
        style={{
          gridTemplateColumns: `repeat(${d}, ${cellPx}px)`,
          gridTemplateRows: `repeat(${d}, ${cellPx}px)`,
        }}
        role="img"
        aria-label={`${d} by ${d} Minecraft circle grid with ${result.blockCount} ring blocks`}
      >
        {result.cells.flatMap((row, y) =>
          row.map((kind, x) => (
            <div
              key={`${y}-${x}`}
              className={`border border-[#374151]/ ${CELL_COLORS[kind]}`}
              style={{ width: cellPx, height: cellPx }}
              title={kind === 'ring' ? 'Place block' : undefined}
            />
          ))
        )}
      </div>
    </div>
  );
}

export function MinecraftCircleForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<MinecraftCircleInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Generate the circle
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Experiment with the diameter to create your Minecraft circle.
        </p>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="mc-diameter">
              Diameter
            </label>
            <div className="grid grid-cols-[1fr_4.5rem] gap-2">
              <input
                id="mc-diameter"
                className={inputClass}
                value={input.diameter}
                onChange={(e) => patch({ diameter: e.target.value })}
                inputMode="numeric"
                min={1}
                max={MAX_DIAMETER}
              />
              <div className={unitClass}>blocks</div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Overall width and height (1–{MAX_DIAMETER}).
            </p>
            <FieldError message={errors.diameter} />
          </div>
          <div>
            <label className={labelClass} htmlFor="mc-thickness">
              Thickness
            </label>
            <div className="grid grid-cols-[1fr_4.5rem] gap-2">
              <input
                id="mc-thickness"
                className={inputClass}
                value={input.thickness}
                onChange={(e) => patch({ thickness: e.target.value })}
                inputMode="numeric"
                min={1}
                max={MAX_DIAMETER}
              />
              <div className={unitClass}>blocks</div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Outline layers. Max is half the diameter (solid when filled).
            </p>
            <FieldError message={errors.thickness} />
          </div>
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">
          Circle preview
        </h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter a valid diameter and thickness to generate the block pattern.
          </p>
        ) : (
          <>
            <p className="mt-2 text-sm text-accent">
              You will need approximately{' '}
              <span className="text-lg font-semibold tabular-nums">
                {result.blockCount}
              </span>{' '}
              blocks to build this circle.
            </p>
            <CircleGrid result={result} />
            <div className="mt-3">
              <p className="mb-1 text-xs font-medium text-accent">Dimensions</p>
              <Stat label="Diameter" value={`${result.diameter} blocks`} />
              <Stat label="Width" value={`${result.width} blocks`} />
              <Stat label="Height" value={`${result.height} blocks`} />
              <Stat label="Thickness" value={`${result.thickness} blocks`} />
              <Stat label="Total blocks" value={String(result.blockCount)} />
            </div>
            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-medium text-accent">
                Block placement pattern (text)
              </summary>
              <pre className="mt-2 max-h-48 overflow-auto rounded-lg border border-border bg-white p-2 font-mono text-[10px] leading-tight text-accent">
                {result.patternText}
              </pre>
              <p className="mt-1 text-xs text-muted-foreground">
                # = place a block · . = empty. Use Share / Copy to export.
              </p>
            </details>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-sm bg-[#3b82f6]" />
                Ring
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-sm bg-[#6b7280]" />
                Interior
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-sm bg-[#f0f0f0] ring-1 ring-[#374151]" />
                Empty
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
