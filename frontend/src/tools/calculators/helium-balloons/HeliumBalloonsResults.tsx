'use client';

import { formatMass, formatVolume, roundN } from './calculation';
import type {
  HeliumBalloonsResult,
  MassUnit,
  VolumeUnit,
} from './types';

interface Props {
  result: HeliumBalloonsResult | null;
  massUnit: MassUnit;
  volumeUnit: VolumeUnit;
}

export function HeliumBalloonsResults({
  result,
  massUnit,
  volumeUnit,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        aria-live="polite"
      >
        Enter payload and balloon details to estimate net lift and required
        balloon count.
      </div>
    );
  }

  const count = result.requiredBalloonCount;
  const vizCount =
    count == null ? 0 : count <= 0 ? 0 : Math.min(count, 24);

  return (
    <div className="space-y-3" aria-live="polite">
      {result.impossibleReason ? (
        <div
          className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          role="status"
        >
          {result.impossibleReason}
        </div>
      ) : (
        <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Required balloons
          </p>
          <p className="mt-1 text-3xl font-semibold text-accent">
            {count == null ? '—' : count.toLocaleString()}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Net lift per balloon:{' '}
            {formatMass(result.netLiftPerBalloonKg, massUnit)}
            {result.liftMarginFraction > 0
              ? ` (usable ${formatMass(result.effectiveLiftPerBalloonKg, massUnit)} after margin)`
              : ''}
          </p>
        </div>
      )}

      <BalloonViz
        count={vizCount}
        total={count}
        payloadLabel={formatMass(result.payloadKg, massUnit)}
      />

      <div className="grid gap-2 sm:grid-cols-2">
        <Metric
          label="Balloon volume"
          value={formatVolume(result.balloonVolumeM3, volumeUnit)}
        />
        <Metric
          label="Gross lift / balloon"
          value={formatMass(result.grossLiftKg, massUnit)}
        />
        <Metric
          label="Gas mass / balloon"
          value={formatMass(result.gasMassKg, massUnit)}
        />
        <Metric
          label="Buoyant force"
          value={`${roundN(result.buoyantForceN, 3)} N`}
        />
        <Metric
          label="Envelope + attachments"
          value={formatMass(result.envelopePlusAttachmentKg, massUnit)}
        />
        <Metric
          label="Net lift / balloon"
          value={formatMass(result.netLiftPerBalloonKg, massUnit)}
        />
        <Metric
          label="Total gas volume"
          value={
            result.totalGasVolumeM3 == null
              ? '—'
              : formatVolume(result.totalGasVolumeM3, volumeUnit)
          }
        />
        <Metric
          label="Excess lift"
          value={
            result.excessLiftKg == null
              ? '—'
              : formatMass(result.excessLiftKg, massUnit)
          }
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">How the lift is computed</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground sm:text-sm">
          <li>
            ρ_air = {result.airDensityKgM3} kg/m³ · ρ_gas ={' '}
            {result.gasDensityKgM3} kg/m³
          </li>
          <li>
            Gross lift = (ρ_air − ρ_gas) × V ={' '}
            {formatMass(result.grossLiftKg, massUnit)}
          </li>
          <li>
            Net lift = gross − envelope − attachments ={' '}
            {formatMass(result.netLiftPerBalloonKg, massUnit)}
          </li>
          {result.assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        {result.warnings.map((w) => (
          <p key={w} className="mt-2 text-xs text-destructive">
            {w}
          </p>
        ))}
        <p className="mt-3 text-xs text-muted-foreground">{result.modelNote}</p>
        <p className="mt-2 text-xs font-medium text-destructive">
          {result.safetyNote}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          How high could your balloon go?
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {result.altitudeNote}
        </p>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 break-all text-sm font-semibold text-accent">
        {value}
      </p>
    </div>
  );
}

function BalloonViz({
  count,
  total,
  payloadLabel,
}: {
  count: number;
  total: number | null;
  payloadLabel: string;
}) {
  return (
    <div
      className="rounded-xl border border-border bg-muted/10 px-3 py-3"
      aria-label="Balloon count visualization"
    >
      <p className="mb-2 text-xs text-muted-foreground">
        Payload {payloadLabel}
        {total != null && total > 24
          ? ` · showing 24 of ${total.toLocaleString()} balloons`
          : total != null
            ? ` · ${total.toLocaleString()} balloon${total === 1 ? '' : 's'}`
            : ''}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-400/80 text-[10px] font-bold text-white"
            aria-hidden
          >
            ●
          </span>
        ))}
        {count === 0 ? (
          <span className="text-xs text-muted-foreground">No balloons drawn</span>
        ) : null}
      </div>
    </div>
  );
}
