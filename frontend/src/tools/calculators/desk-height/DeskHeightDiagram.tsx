'use client';

import type { DeskHeightResult } from './types';
import { diagramScale } from './calculation';

interface Props {
  result: DeskHeightResult;
}

/** Lightweight explanatory SVG — not an anatomical simulation. */
export function DeskHeightDiagram({ result }: Props) {
  const scale = diagramScale(result.statureCm);
  const sitting = result.position === 'sitting';
  const deskY = sitting ? 118 : 95;
  const chairSeatY = 145;
  const eyeY = sitting ? 72 : 48;
  const elbowY = sitting ? 112 : 88;
  const floorY = 190;

  return (
    <figure className="rounded-xl border border-border bg-muted/10 p-3">
      <figcaption className="mb-2 text-xs font-semibold text-accent">
        Workstation sketch ({sitting ? 'sitting' : 'standing'}) — explanatory
        only
      </figcaption>
      <svg
        viewBox="0 0 320 210"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label={
          sitting
            ? `Sitting workstation diagram. Desk about ${result.desk.mid} centimeters, chair about ${result.chair?.mid ?? 'n/a'} centimeters.`
            : `Standing workstation diagram. Desk about ${result.desk.mid} centimeters.`
        }
      >
        {/* Floor */}
        <line
          x1="20"
          y1={floorY}
          x2="300"
          y2={floorY}
          stroke="#163c43"
          strokeWidth="2"
        />

        {/* Desk */}
        <rect
          x="140"
          y={deskY}
          width="140"
          height="8"
          rx="2"
          fill="#163c43"
        />
        <rect
          x="150"
          y={deskY + 8}
          width="8"
          height={floorY - deskY - 8}
          fill="#94a3b8"
        />
        <rect
          x="260"
          y={deskY + 8}
          width="8"
          height={floorY - deskY - 8}
          fill="#94a3b8"
        />

        {/* Monitor */}
        <rect
          x="200"
          y={deskY - 42}
          width="54"
          height="36"
          rx="2"
          fill="#cbd5e1"
          stroke="#163c43"
        />
        <rect x="224" y={deskY - 6} width="6" height="6" fill="#64748b" />

        {/* Keyboard */}
        <rect
          x="160"
          y={deskY - 4}
          width="36"
          height="4"
          rx="1"
          fill="#64748b"
        />

        {sitting ? (
          <>
            {/* Chair */}
            <rect
              x="70"
              y={chairSeatY}
              width="55"
              height="8"
              rx="2"
              fill="#0f766e"
            />
            <rect
              x="78"
              y={chairSeatY + 8}
              width="8"
              height={floorY - chairSeatY - 8}
              fill="#64748b"
            />
            <rect
              x="108"
              y={chairSeatY + 8}
              width="8"
              height={floorY - chairSeatY - 8}
              fill="#64748b"
            />
            <path
              d="M75 145 L75 100 L110 95"
              fill="none"
              stroke="#0f766e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Person sitting */}
            <g transform={`translate(95 ${100 - (scale - 1) * 20}) scale(${scale})`}>
              <circle cx="0" cy="-28" r="10" fill="#163c43" />
              <line
                x1="0"
                y1="-18"
                x2="0"
                y2="20"
                stroke="#163c43"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="0"
                x2="28"
                y2="8"
                stroke="#163c43"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="20"
                x2="-12"
                y2="48"
                stroke="#163c43"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="20"
                x2="14"
                y2="48"
                stroke="#163c43"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          </>
        ) : (
          <g transform={`translate(110 ${70 - (scale - 1) * 30}) scale(${scale})`}>
            <circle cx="0" cy="-50" r="10" fill="#163c43" />
            <line
              x1="0"
              y1="-40"
              x2="0"
              y2="30"
              stroke="#163c43"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="-10"
              x2="32"
              y2="0"
              stroke="#163c43"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="30"
              x2="-10"
              y2="70"
              stroke="#163c43"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="30"
              x2="12"
              y2="70"
              stroke="#163c43"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Indicators */}
        <line
          x1="28"
          y1={deskY}
          x2="28"
          y2={floorY}
          stroke="#e11d48"
          strokeWidth="1.5"
          strokeDasharray="3 2"
        />
        <text x="32" y={(deskY + floorY) / 2} fontSize="9" fill="#e11d48">
          Desk ~{result.desk.mid} cm
        </text>

        {sitting && result.chair ? (
          <>
            <line
              x1="48"
              y1={chairSeatY}
              x2="48"
              y2={floorY}
              stroke="#0f766e"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text
              x="52"
              y={(chairSeatY + floorY) / 2}
              fontSize="9"
              fill="#0f766e"
            >
              Chair ~{result.chair.mid} cm
            </text>
          </>
        ) : null}

        <line
          x1="295"
          y1={eyeY}
          x2="310"
          y2={eyeY}
          stroke="#2563eb"
          strokeWidth="2"
        />
        <text x="250" y={eyeY - 4} fontSize="8" fill="#2563eb">
          Eye / monitor
        </text>
        <line
          x1="295"
          y1={elbowY}
          x2="310"
          y2={elbowY}
          stroke="#ca8a04"
          strokeWidth="2"
        />
        <text x="248" y={elbowY + 10} fontSize="8" fill="#ca8a04">
          Elbow ~{result.elbowFloor.mid}
        </text>
      </svg>
    </figure>
  );
}
