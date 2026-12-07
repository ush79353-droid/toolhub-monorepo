'use client';

import type { VocalRangeResult } from './types';
import type { VoiceTypeDef } from './voice-types';

/** Chart spans C2 (MIDI 36) through C6 (84) inclusive for positioning. */
const CHART_LOW = 36;
const CHART_HIGH = 84;
const CHART_SPAN = CHART_HIGH - CHART_LOW;

interface Props {
  voices: readonly VoiceTypeDef[];
  result: VocalRangeResult | null;
}

export function VocalRangeChart({ voices, result }: Props) {
  const rows = [...voices].sort((a, b) => a.chartOrder - b.chartOrder);

  const pct = (midi: number) =>
    Math.max(0, Math.min(100, ((midi - CHART_LOW) / CHART_SPAN) * 100));

  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-xs font-medium text-accent">
        Vocal range chart (C2–C6)
      </p>
      <div className="min-w-[28rem] space-y-2">
        {rows.map((v) => {
          const left = pct(v.lowMidi);
          const width = Math.max(1.5, pct(v.highMidi) - pct(v.lowMidi));
          return (
            <div key={v.id} className="flex items-center gap-2">
              <div className="w-24 shrink-0 text-right text-[11px] font-medium text-accent">
                {v.name}
              </div>
              <div className="relative h-7 flex-1 rounded bg-muted/40">
                <div
                  className="absolute top-1 h-5 rounded-sm opacity-90"
                  style={{
                    left: `${left}%`,
                    width: `${width}%`,
                    backgroundColor: v.color,
                  }}
                  title={`${v.lowLabel}–${v.highLabel}`}
                />
                {result ? (
                  <div
                    className="absolute top-0 h-7 border-x-2 border-accent/70 bg-accent/10"
                    style={{
                      left: `${pct(result.lowMidi)}%`,
                      width: `${Math.max(0.8, pct(result.highMidi) - pct(result.lowMidi))}%`,
                    }}
                    title={`You: ${result.rangeDisplay}`}
                  />
                ) : null}
              </div>
            </div>
          );
        })}
        <div className="flex justify-between pl-24 text-[10px] text-muted-foreground">
          <span>C2</span>
          <span>C3</span>
          <span>C4</span>
          <span>C5</span>
          <span>C6</span>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">
        Colored bars = reference classifications · dark outline = your selected
        span
      </p>
    </div>
  );
}
