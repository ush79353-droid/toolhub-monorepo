'use client';

import type { FaceShape, MeasurementMode } from './types';
import { FACE_SHAPE_LABELS } from './types';

interface SunglassesDiagramProps {
  mode: MeasurementMode;
  faceShape: FaceShape | '';
  lensLabel: string;
  bridgeLabel: string;
  templeLabel: string;
  frameMarking: string;
}

export function SunglassesDiagram({
  mode,
  faceShape,
  lensLabel,
  bridgeLabel,
  templeLabel,
  frameMarking,
}: SunglassesDiagramProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-white p-3">
        <p className="mb-2 text-[13px] font-semibold text-accent">
          {mode === 'frame'
            ? 'Frame markings (example)'
            : 'Face width measurement'}
        </p>
        <svg
          viewBox="0 0 300 150"
          className="mx-auto h-auto w-full max-w-[320px]"
          role="img"
          aria-label={
            mode === 'frame'
              ? `Sunglasses frame diagram. Marking ${frameMarking}. Lens ${lensLabel}, bridge ${bridgeLabel}, temple ${templeLabel}.`
              : 'Face width measurement: cheekbone to cheekbone across the front of the face.'
          }
        >
          {mode === 'frame' ? (
            <g>
              {/* Lenses */}
              <ellipse
                cx="95"
                cy="70"
                rx="40"
                ry="28"
                fill="#d4e4e8"
                stroke="#163c43"
                strokeWidth="2"
              />
              <ellipse
                cx="185"
                cy="70"
                rx="40"
                ry="28"
                fill="#d4e4e8"
                stroke="#163c43"
                strokeWidth="2"
              />
              {/* Bridge */}
              <path
                d="M135 70 Q140 58 150 58 Q160 58 165 70"
                fill="none"
                stroke="#c45c6a"
                strokeWidth="3"
              />
              {/* Temples */}
              <line
                x1="55"
                y1="70"
                x2="20"
                y2="55"
                stroke="#163c43"
                strokeWidth="2"
              />
              <line
                x1="225"
                y1="70"
                x2="260"
                y2="55"
                stroke="#163c43"
                strokeWidth="2"
              />
              <text x="95" y="74" textAnchor="middle" fill="#163c43" fontSize="9">
                L {lensLabel}
              </text>
              <text x="150" y="48" textAnchor="middle" fill="#c45c6a" fontSize="9">
                B {bridgeLabel}
              </text>
              <text x="270" y="52" textAnchor="middle" fill="#163c43" fontSize="8">
                Temple
              </text>
              <text
                x="150"
                y="130"
                textAnchor="middle"
                fill="#163c43"
                fontSize="11"
                fontWeight="600"
              >
                {frameMarking}
              </text>
              <text
                x="150"
                y="145"
                textAnchor="middle"
                fill="#64748b"
                fontSize="8"
              >
                lens □ bridge · temple
              </text>
            </g>
          ) : (
            <g>
              {/* Face oval */}
              <ellipse
                cx="150"
                cy="75"
                rx="55"
                ry="65"
                fill="#d4e4e8"
                stroke="#163c43"
                strokeWidth="2"
              />
              {/* Width arrows */}
              <line
                x1="95"
                y1="75"
                x2="205"
                y2="75"
                stroke="#c45c6a"
                strokeWidth="2"
              />
              <circle cx="95" cy="75" r="3" fill="#c45c6a" />
              <circle cx="205" cy="75" r="3" fill="#c45c6a" />
              <text
                x="150"
                y="68"
                textAnchor="middle"
                fill="#c45c6a"
                fontSize="10"
                fontWeight="600"
              >
                Face width
              </text>
              <text
                x="150"
                y="140"
                textAnchor="middle"
                fill="#64748b"
                fontSize="8"
              >
                Cheekbone to cheekbone (approx.)
              </text>
            </g>
          )}
        </svg>
      </div>

      {faceShape ? (
        <div className="rounded-xl border border-border bg-white p-3">
          <p className="mb-2 text-[13px] font-semibold text-accent">
            Face shape · {FACE_SHAPE_LABELS[faceShape]}
          </p>
          <svg
            viewBox="0 0 120 140"
            className="mx-auto h-auto w-full max-w-[120px]"
            role="img"
            aria-label={`${FACE_SHAPE_LABELS[faceShape]} face silhouette.`}
          >
            <FaceShapePath shape={faceShape} />
          </svg>
        </div>
      ) : null}
    </div>
  );
}

function FaceShapePath({ shape }: { shape: FaceShape }) {
  const common = {
    fill: '#d4e4e8',
    stroke: '#163c43',
    strokeWidth: 2,
  };
  if (shape === 'round') {
    return <ellipse cx="60" cy="70" rx="42" ry="48" {...common} />;
  }
  if (shape === 'square') {
    return <rect x="20" y="25" width="80" height="95" rx="8" {...common} />;
  }
  if (shape === 'oblong') {
    return <ellipse cx="60" cy="70" rx="34" ry="55" {...common} />;
  }
  if (shape === 'heart') {
    return (
      <path
        d="M60 30 C40 20 18 35 22 55 C26 75 45 95 60 115 C75 95 94 75 98 55 C102 35 80 20 60 30 Z"
        {...common}
      />
    );
  }
  if (shape === 'diamond') {
    return (
      <path
        d="M60 22 L95 70 L60 118 L25 70 Z"
        {...common}
      />
    );
  }
  if (shape === 'triangle') {
    return (
      <path
        d="M30 28 L90 28 L75 115 L45 115 Z"
        {...common}
      />
    );
  }
  // oval
  return <ellipse cx="60" cy="70" rx="38" ry="52" {...common} />;
}
