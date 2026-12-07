'use client';

import { FLAT_STAFF_Y, SHARP_STAFF_Y } from './types';

interface Props {
  sharps: number;
  flats: number;
  label: string;
}

/** Compact treble-clef staff with dynamic key-signature accidentals. */
export function KeySignatureStaff({ sharps, flats, label }: Props) {
  const lines = [30, 42, 54, 66, 78];
  const startX = 56;
  const gap = 14;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 220 110"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label={`Treble staff key signature for ${label}`}
      >
        <title>{`Key signature: ${label}`}</title>
        {lines.map((y) => (
          <line
            key={y}
            x1={20}
            x2={210}
            y1={y}
            y2={y}
            stroke="#163c43"
            strokeWidth={1.25}
          />
        ))}
        {/* Simplified treble clef */}
        <text
          x={24}
          y={82}
          fontSize={54}
          fontFamily="Georgia, 'Times New Roman', serif"
          fill="#163c43"
        >
          𝄞
        </text>
        {sharps > 0
          ? Array.from({ length: sharps }, (_, i) => (
              <text
                key={`s${i}`}
                x={startX + i * gap}
                y={SHARP_STAFF_Y[i]! + 6}
                fontSize={22}
                fontFamily="Georgia, serif"
                fill="#0b6e99"
                textAnchor="middle"
              >
                ♯
              </text>
            ))
          : null}
        {flats > 0
          ? Array.from({ length: flats }, (_, i) => (
              <text
                key={`f${i}`}
                x={startX + i * gap}
                y={FLAT_STAFF_Y[i]! + 6}
                fontSize={22}
                fontFamily="Georgia, serif"
                fill="#0b6e99"
                textAnchor="middle"
              >
                ♭
              </text>
            ))
          : null}
        {sharps === 0 && flats === 0 ? (
          <text
            x={120}
            y={58}
            fontSize={11}
            fill="#64748b"
            textAnchor="middle"
          >
            no sharps or flats
          </text>
        ) : null}
      </svg>
    </div>
  );
}
