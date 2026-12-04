'use client';

import { formatPowerMw } from './calculation';
import type { HeadphonePowerResult } from './types';

interface Props {
  result: HeadphonePowerResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function HeadphonePowerResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter headphone impedance, sensitivity, and target loudness to see
        required power, voltage, and current.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Required headphone drive
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatPowerMw(result.requiredPowerWithHeadroomMw)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{result.statusLabel}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Listening power (no headroom): {formatPowerMw(result.requiredPowerMw)}{' '}
          · headroom {result.headroomDb} dB
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Voltage (RMS)"
          value={`${result.requiredVoltageRms.toFixed(4)} V`}
        />
        <Metric
          label="Current (RMS)"
          value={`${result.requiredCurrentMa.toFixed(3)} mA`}
        />
        <Metric
          label="Equiv. dB SPL / 1 mW"
          value={result.equivalentSensitivityMw.toFixed(2)}
        />
        <Metric
          label="Equiv. dB SPL / 1 V"
          value={result.equivalentSensitivityV.toFixed(2)}
        />
      </div>

      {result.availablePowerMw != null ? (
        <div className="rounded-2xl border border-border bg-muted/20 p-4">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Amplifier capability
          </p>
          <p className="mt-1 text-lg font-semibold text-accent">
            {formatPowerMw(result.availablePowerMw)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Source: {result.availablePowerSource}
            {result.powerRatio != null
              ? ` · ratio ${result.powerRatio.toFixed(2)}× required (with headroom)`
              : ''}
          </p>
          <p
            className={`mt-2 text-sm font-medium ${
              result.amplifierSufficient
                ? 'text-emerald-700'
                : 'text-destructive'
            }`}
          >
            {result.amplifierSufficient
              ? 'Stated/derived amp power meets this target with headroom.'
              : 'Stated/derived amp power is below this target with headroom.'}
          </p>
        </div>
      ) : null}

      {result.dampingFactor != null ? (
        <div className="rounded-xl border border-border bg-white px-3 py-2.5">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Damping factor
          </p>
          <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
            {Number.isFinite(result.dampingFactor)
              ? result.dampingFactor.toFixed(2)
              : '∞ (≈0 Ω out)'}
          </p>
        </div>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
