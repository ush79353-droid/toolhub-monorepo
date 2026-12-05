'use client';

import {
  GUIDANCE_NOTE,
  type EpFieldErrors,
  type MinecraftEndPortalInput,
  type MinecraftEndPortalResult,
  type ObservationInput,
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

interface Props {
  input: MinecraftEndPortalInput;
  errors: EpFieldErrors;
  result: MinecraftEndPortalResult | null;
  onChange: (next: MinecraftEndPortalInput) => void;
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

function ObservationFields({
  title,
  hint,
  value,
  errorKeys,
  errors,
  onPatch,
}: {
  title: string;
  hint: string;
  value: ObservationInput;
  errorKeys: { x: keyof EpFieldErrors; z: keyof EpFieldErrors; angle: keyof EpFieldErrors };
  errors: EpFieldErrors;
  onPatch: (partial: Partial<ObservationInput>) => void;
}) {
  return (
    <div className={sectionClass}>
      <h3 className="text-sm font-semibold text-accent">{title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass}>X coordinate</label>
          <input
            className={inputClass}
            value={value.x}
            onChange={(e) => onPatch({ x: e.target.value })}
            inputMode="decimal"
          />
          <FieldError message={errors[errorKeys.x]} />
        </div>
        <div>
          <label className={labelClass}>Z coordinate</label>
          <input
            className={inputClass}
            value={value.z}
            onChange={(e) => onPatch({ z: e.target.value })}
            inputMode="decimal"
          />
          <FieldError message={errors[errorKeys.z]} />
        </div>
        <div>
          <label className={labelClass}>Throw direction</label>
          <div className="grid grid-cols-[1fr_2.75rem] gap-2">
            <input
              className={inputClass}
              value={value.angleDeg}
              onChange={(e) => onPatch({ angleDeg: e.target.value })}
              inputMode="decimal"
            />
            <div className={unitClass}>°</div>
          </div>
          <FieldError message={errors[errorKeys.angle]} />
        </div>
      </div>
    </div>
  );
}

function TriangulationSvg({ result }: { result: MinecraftEndPortalResult }) {
  const pad = 24;
  const size = 220;
  // Fit obs1 at left-ish, estimate at right; schematic only
  const pts = [
    { x: 0, z: 0, label: '1' },
    { x: result.estimatedX, z: result.estimatedZ, label: 'S' },
  ];
  const xs = pts.map((p) => p.x);
  const zs = pts.map((p) => p.z);
  const minX = Math.min(...xs) - 20;
  const maxX = Math.max(...xs) + 20;
  const minZ = Math.min(...zs) - 20;
  const maxZ = Math.max(...zs) + 20;
  const span = Math.max(maxX - minX, maxZ - minZ, 1);
  const sx = (x: number) => pad + ((x - minX) / span) * (size - 2 * pad);
  const sz = (z: number) => pad + ((z - minZ) / span) * (size - 2 * pad);

  const x1 = sx(0);
  const z1 = sz(0);
  const xsEst = sx(result.estimatedX);
  const zsEst = sz(result.estimatedZ);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mt-3 w-full max-w-[14rem] rounded-lg border border-border bg-white"
      role="img"
      aria-label="Schematic of first observation and estimated stronghold"
    >
      <line
        x1={pad}
        y1={size / 2}
        x2={size - pad}
        y2={size / 2}
        stroke="#cbd5e1"
        strokeWidth={1}
      />
      <line
        x1={size / 2}
        y1={pad}
        x2={size / 2}
        y2={size - pad}
        stroke="#cbd5e1"
        strokeWidth={1}
      />
      <line
        x1={x1}
        y1={z1}
        x2={xsEst}
        y2={zsEst}
        stroke="#3b82f6"
        strokeWidth={2}
        strokeDasharray="4 3"
      />
      <circle cx={x1} cy={z1} r={5} fill="#64748b" />
      <circle cx={xsEst} cy={zsEst} r={6} fill="#2563eb" />
      <text x={x1 + 8} y={z1 - 8} className="fill-accent text-[10px]">
        Obs1
      </text>
      <text x={xsEst + 8} y={zsEst - 8} className="fill-accent text-[10px]">
        Est.
      </text>
    </svg>
  );
}

export function MinecraftEndPortalForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patchObs = (
    key: 'obs1' | 'obs2' | 'obs3',
    partial: Partial<ObservationInput>
  ) =>
    onChange({
      ...input,
      [key]: { ...input[key], ...partial },
    });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <p className="text-xs text-muted-foreground">
        Angle guide: 0° east (+X), 90° south (+Z), 180° west (−X), 270° north
        (−Z). Convert from Minecraft yaw if needed before entering.
      </p>

      <ObservationFields
        title="First Eye of Ender"
        hint="Stand still, note F3 X/Z, throw, and enter the flight direction in calculator degrees."
        value={input.obs1}
        errorKeys={{ x: 'obs1x', z: 'obs1z', angle: 'obs1angle' }}
        errors={errors}
        onPatch={(p) => patchObs('obs1', p)}
      />

      <ObservationFields
        title="Second Eye of Ender"
        hint="Move sideways (not along the first ray), then throw again from a new X/Z."
        value={input.obs2}
        errorKeys={{ x: 'obs2x', z: 'obs2z', angle: 'obs2angle' }}
        errors={errors}
        onPatch={(p) => patchObs('obs2', p)}
      />

      <div className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useObs3}
            onChange={(e) =>
              onChange({ ...input, useObs3: e.target.checked })
            }
          />
          Optional third observation (least-squares)
        </label>
        {input.useObs3 ? (
          <div className="mt-3">
            <ObservationFields
              title="Third Eye of Ender"
              hint="Another distinct throw improves confidence when angles disagree."
              value={input.obs3}
              errorKeys={{ x: 'obs3x', z: 'obs3z', angle: 'obs3angle' }}
              errors={errors}
              onPatch={(p) => patchObs('obs3', p)}
            />
          </div>
        ) : null}
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">
          Find the End Portal
        </h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter two valid observations to estimate the stronghold location.
          </p>
        ) : (
          <>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Estimated stronghold (not exact portal room)
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              X {result.estimatedX.toFixed(1)}, Z{' '}
              {result.estimatedZ.toFixed(1)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Block coords ≈ X {result.blockX}, Z {result.blockZ}
            </p>
            <div className="mt-3">
              <Stat
                label="Distance from first throw"
                value={`${result.distanceFromObs1.toFixed(1)} blocks`}
              />
              <Stat
                label="Bearing from first throw"
                value={`${result.bearingFromObs1Deg.toFixed(1)}°`}
              />
              <Stat
                label="Method"
                value={
                  result.mode === 'two-ray'
                    ? 'Two-ray intersection'
                    : 'Three-ray least squares'
                }
              />
              {result.residualRms != null ? (
                <Stat
                  label="Residual RMS"
                  value={`${result.residualRms.toFixed(2)} blocks`}
                />
              ) : null}
            </div>
            {result.warning ? (
              <p className="mt-2 text-xs text-amber-800" role="status">
                {result.warning}
              </p>
            ) : null}
            <TriangulationSvg result={result} />
          </>
        )}
      </div>
    </div>
  );
}
