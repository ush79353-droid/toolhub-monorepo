'use client';

import type { BeatUnitId } from './types';

interface Props {
  bpm: number;
  timeSignatureLabel: string;
  numerator: number;
  denominator: number;
  beatUnit: BeatUnitId;
  tempoLabel: string;
}

function beatGlyph(unit: BeatUnitId): string {
  switch (unit) {
    case 'whole':
      return '𝅝';
    case 'half':
      return '𝅗𝅥';
    case 'quarter':
      return '♩';
    case 'eighth':
      return '♪';
    case 'sixteenth':
      return '♬';
    case 'dotted-half':
      return '𝅗𝅥.';
    case 'dotted-quarter':
      return '♩.';
    case 'dotted-eighth':
      return '♪.';
    default:
      return '♩';
  }
}

/** Dynamic staff showing tempo marking, BPM, and time signature. */
export function MusicNotationDiagram({
  bpm,
  timeSignatureLabel,
  numerator,
  denominator,
  beatUnit,
  tempoLabel,
}: Props) {
  const lines = [36, 48, 60, 72, 84];
  const shortTempo = tempoLabel.replace(' (approx.)', '');
  const bpmLabel = Number.isFinite(bpm) ? Math.round(bpm) : '—';

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border bg-muted/20 p-2">
      <svg
        viewBox="0 0 320 120"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label={`Staff showing ${shortTempo} at ${bpmLabel} BPM in ${timeSignatureLabel}`}
      >
        <title>
          {`${shortTempo} = ${bpmLabel} · ${timeSignatureLabel} · beat ${beatUnit}`}
        </title>
        {lines.map((y) => (
          <line
            key={y}
            x1={16}
            x2={304}
            y1={y}
            y2={y}
            stroke="#163c43"
            strokeWidth={1.2}
          />
        ))}
        <text
          x={20}
          y={88}
          fontSize={52}
          fontFamily="Georgia, 'Times New Roman', serif"
          fill="#163c43"
        >
          𝄞
        </text>
        <text
          x={58}
          y={58}
          fontSize={22}
          fontWeight={700}
          fontFamily="Georgia, serif"
          fill="#0b6e99"
        >
          {numerator}
        </text>
        <text
          x={58}
          y={78}
          fontSize={22}
          fontWeight={700}
          fontFamily="Georgia, serif"
          fill="#0b6e99"
        >
          {denominator}
        </text>
        <text
          x={100}
          y={28}
          fontSize={12}
          fontStyle="italic"
          fill="#163c43"
        >
          {shortTempo}
        </text>
        <text x={100} y={54} fontSize={14} fontWeight={600} fill="#0b6e99">
          ♩ = {bpmLabel}
        </text>
        <text x={100} y={74} fontSize={11} fill="#64748b">
          Beat unit: {beatGlyph(beatUnit)} ({beatUnit})
        </text>
        <text x={100} y={94} fontSize={11} fill="#64748b">
          Signature {timeSignatureLabel}
        </text>
        {/* Simple measure span */}
        <line
          x1={250}
          x2={250}
          y1={36}
          y2={84}
          stroke="#94a3b8"
          strokeWidth={1.5}
        />
        <text
          x={270}
          y={64}
          fontSize={18}
          fill="#163c43"
          textAnchor="middle"
        >
          {beatGlyph(beatUnit)}
        </text>
      </svg>
    </div>
  );
}
