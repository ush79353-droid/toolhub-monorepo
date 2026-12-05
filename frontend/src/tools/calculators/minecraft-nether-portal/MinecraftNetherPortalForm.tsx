'use client';

import {
  GUIDANCE_NOTE,
  type MinecraftNetherPortalInput,
  type MinecraftNetherPortalResult,
  type NpFieldErrors,
  type PortalCalcMode,
  type PortalDirection,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: MinecraftNetherPortalInput;
  errors: NpFieldErrors;
  result: MinecraftNetherPortalResult | null;
  onChange: (next: MinecraftNetherPortalInput) => void;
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

export function MinecraftNetherPortalForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<MinecraftNetherPortalInput>) =>
    onChange({ ...input, ...partial });

  const sourceIsOverworld = input.direction === 'overworld-to-nether';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          I want to calculate…
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="np-mode">
              Mode
            </label>
            <select
              id="np-mode"
              className={selectClass}
              value={input.mode}
              onChange={(e) =>
                patch({ mode: e.target.value as PortalCalcMode })
              }
            >
              <option value="coordinates">Coordinates</option>
              <option value="blocks">Blocks (horizontal distance)</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="np-dir">
              Direction
            </label>
            <select
              id="np-dir"
              className={selectClass}
              value={input.direction}
              onChange={(e) =>
                patch({ direction: e.target.value as PortalDirection })
              }
            >
              <option value="overworld-to-nether">
                Overworld → Nether
              </option>
              <option value="nether-to-overworld">
                Nether → Overworld
              </option>
            </select>
          </div>
        </div>
      </div>

      {input.mode === 'coordinates' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            {sourceIsOverworld ? 'Overworld' : 'Nether'} coordinates
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="np-x">
                X
              </label>
              <input
                id="np-x"
                className={inputClass}
                value={input.x}
                onChange={(e) => patch({ x: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.x} />
            </div>
            <div>
              <label className={labelClass} htmlFor="np-y">
                Y
              </label>
              <input
                id="np-y"
                className={inputClass}
                value={input.y}
                onChange={(e) => patch({ y: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.y} />
            </div>
            <div>
              <label className={labelClass} htmlFor="np-z">
                Z
              </label>
              <input
                id="np-z"
                className={inputClass}
                value={input.z}
                onChange={(e) => patch({ z: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.z} />
            </div>
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Horizontal distance ({sourceIsOverworld ? 'Overworld' : 'Nether'})
          </h3>
          <div className="mt-3">
            <label className={labelClass} htmlFor="np-dist">
              Blocks
            </label>
            <input
              id="np-dist"
              className={inputClass}
              value={input.distance}
              onChange={(e) => patch({ distance: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.distance} />
          </div>
        </div>
      )}

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">
          Corresponding {result?.destLabel ?? 'destination'}
        </h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter valid source values to convert.
          </p>
        ) : result.mode === 'coordinates' &&
          result.source &&
          result.destination ? (
          <>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Source ({result.sourceLabel})
            </p>
            <div className="mt-1">
              <Stat label="X" value={String(result.source.x)} />
              <Stat label="Y" value={String(result.source.y)} />
              <Stat label="Z" value={String(result.source.z)} />
            </div>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Destination ({result.destLabel})
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              X {result.destination.x}, Y {result.destination.y}, Z{' '}
              {result.destination.z}
            </p>
            <div className="mt-2">
              <Stat label="X" value={String(result.destination.x)} />
              <Stat label="Y" value={String(result.destination.y)} />
              <Stat label="Z" value={String(result.destination.z)} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              X/Z use ÷8 or ×8; Y is unchanged. OW→Nether uses floor toward −∞.
            </p>
          </>
        ) : (
          <>
            <div className="mt-2">
              <Stat
                label={`${result.sourceLabel} distance`}
                value={`${result.sourceDistance} blocks`}
              />
              <Stat
                label={`${result.destLabel} distance`}
                value={`${result.destDistance} blocks`}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Horizontal only: factor of 8 between dimensions.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
