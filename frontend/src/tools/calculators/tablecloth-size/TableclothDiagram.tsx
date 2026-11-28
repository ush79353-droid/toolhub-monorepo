'use client';

import type { DropStyle, TableShape } from './types';
import { DROP_STYLE_LABELS, SHAPE_LABELS } from './types';

interface TableclothDiagramProps {
  shape: TableShape;
  dropStyle: DropStyle;
  /** Finished size labels for accessibility (already formatted). */
  sizeHint?: string;
}

export function TableclothDiagram({
  shape,
  dropStyle,
  sizeHint,
}: TableclothDiagramProps) {
  const floor = dropStyle === 'floor-length';

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        {SHAPE_LABELS[shape]}
      </p>
      <svg
        viewBox="0 0 240 180"
        className="mx-auto h-auto w-full max-w-[240px]"
        role="img"
        aria-label={`${SHAPE_LABELS[shape]} with ${DROP_STYLE_LABELS[dropStyle]} drop${sizeHint ? `, about ${sizeHint}` : ''}. Conceptual overhang diagram.`}
      >
        {/* Floor line when floor-length */}
        {floor ? (
          <line
            x1="16"
            y1="168"
            x2="224"
            y2="168"
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
        ) : null}

        {/* Cloth (outer) */}
        {shape === 'round' ? (
          <ellipse
            cx="120"
            cy="88"
            rx="88"
            ry="88"
            fill="#d4e4e8"
            stroke="#163c43"
            strokeWidth="1.4"
          />
        ) : shape === 'oval' ? (
          <ellipse
            cx="120"
            cy="88"
            rx="100"
            ry="62"
            fill="#d4e4e8"
            stroke="#163c43"
            strokeWidth="1.4"
          />
        ) : shape === 'square' ? (
          <rect
            x="40"
            y="28"
            width="160"
            height="120"
            rx="2"
            fill="#d4e4e8"
            stroke="#163c43"
            strokeWidth="1.4"
          />
        ) : (
          <rect
            x="28"
            y="40"
            width="184"
            height="96"
            rx="2"
            fill="#d4e4e8"
            stroke="#163c43"
            strokeWidth="1.4"
          />
        )}

        {/* Table (inner) */}
        {shape === 'round' ? (
          <ellipse
            cx="120"
            cy="88"
            rx="52"
            ry="52"
            fill="#e8eef0"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        ) : shape === 'oval' ? (
          <ellipse
            cx="120"
            cy="88"
            rx="64"
            ry="36"
            fill="#e8eef0"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        ) : shape === 'square' ? (
          <rect
            x="70"
            y="58"
            width="100"
            height="60"
            fill="#e8eef0"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        ) : (
          <rect
            x="58"
            y="62"
            width="124"
            height="52"
            fill="#e8eef0"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        )}

        {/* Drop arrows (left/right) */}
        <line
          x1="28"
          y1="88"
          x2="58"
          y2="88"
          stroke="#c45c26"
          strokeWidth="1.5"
          markerEnd="url(#tc-arrow)"
        />
        <line
          x1="212"
          y1="88"
          x2="182"
          y2="88"
          stroke="#c45c26"
          strokeWidth="1.5"
          markerEnd="url(#tc-arrow)"
        />
        <text x="36" y="80" fontSize="8" fill="#c45c26">
          D
        </text>
        <text x="192" y="80" fontSize="8" fill="#c45c26">
          D
        </text>

        {/* Height mark for floor-length */}
        {floor ? (
          <>
            <line
              x1="210"
              y1="88"
              x2="210"
              y2="168"
              stroke="#163c43"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <text x="214" y="130" fontSize="8" fill="#163c43">
              H−C
            </text>
          </>
        ) : null}

        <defs>
          <marker
            id="tc-arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#c45c26" />
          </marker>
        </defs>

        <text x="120" y="176" textAnchor="middle" fontSize="9" fill="#163c43">
          Drop D each side — conceptual
        </text>
      </svg>
    </div>
  );
}
