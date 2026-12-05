'use client';

import type { ReactNode } from 'react';
import type { Bit, GateType } from './types';
import { getGateInputCount } from './calculation';

interface Props {
  gate: GateType;
  a: Bit;
  b: Bit;
  y: Bit;
}

const INK = '#163c43';
const ACTIVE = '#0284c7';

function BitDot({
  cx,
  cy,
  on,
}: {
  cx: number;
  cy: number;
  on: boolean;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={5}
      fill={on ? ACTIVE : '#e2e8f0'}
      stroke={INK}
      strokeWidth={1.5}
    />
  );
}

/** ANSI-ish gate body paths centered around (160,100). */
function GateBody({ gate }: { gate: GateType }) {
  const bubble =
    gate === 'NAND' ||
    gate === 'NOR' ||
    gate === 'NOT' ||
    gate === 'XNOR';
  let body: ReactNode = null;

  if (gate === 'AND' || gate === 'NAND') {
    body = (
      <path
        d="M120 55 L160 55 Q210 55 210 100 Q210 145 160 145 L120 145 Z"
        fill="#f8fafc"
        stroke={INK}
        strokeWidth={2.5}
      />
    );
  } else if (gate === 'OR' || gate === 'NOR') {
    body = (
      <path
        d="M118 55 Q145 55 170 75 Q195 100 170 125 Q145 145 118 145 Q145 100 118 55 Z"
        fill="#f8fafc"
        stroke={INK}
        strokeWidth={2.5}
      />
    );
  } else if (gate === 'XOR' || gate === 'XNOR') {
    body = (
      <>
        <path
          d="M110 55 Q137 100 110 145"
          fill="none"
          stroke={INK}
          strokeWidth={2.5}
        />
        <path
          d="M122 55 Q149 55 174 75 Q199 100 174 125 Q149 145 122 145 Q149 100 122 55 Z"
          fill="#f8fafc"
          stroke={INK}
          strokeWidth={2.5}
        />
      </>
    );
  } else {
    // NOT / BUFFER triangle
    body = (
      <path
        d="M125 55 L200 100 L125 145 Z"
        fill="#f8fafc"
        stroke={INK}
        strokeWidth={2.5}
      />
    );
  }

  const outX =
    gate === 'AND' || gate === 'NAND'
      ? 210
      : gate === 'OR' || gate === 'NOR'
        ? 195
        : gate === 'XOR' || gate === 'XNOR'
          ? 199
          : 200;

  return (
    <g>
      {body}
      {bubble ? (
        <circle
          cx={outX + 8}
          cy={100}
          r={7}
          fill="#fff"
          stroke={INK}
          strokeWidth={2.5}
        />
      ) : null}
    </g>
  );
}

export function LogicGateDiagram({ gate, a, b, y }: Props) {
  const dual = getGateInputCount(gate) === 2;
  const outWireStart =
    gate === 'AND' || gate === 'NAND'
      ? 210
      : gate === 'OR' || gate === 'NOR'
        ? 195
        : gate === 'XOR' || gate === 'XNOR'
          ? 199
          : 200;
  const bubble =
    gate === 'NAND' ||
    gate === 'NOR' ||
    gate === 'NOT' ||
    gate === 'XNOR';
  const wireX = bubble ? outWireStart + 15 : outWireStart;

  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-1 px-1 text-[13px] font-semibold text-accent">
        {gate} gate symbol
      </p>
      <svg
        viewBox="0 0 340 200"
        className="h-auto w-full"
        role="img"
        aria-label={`${gate} gate diagram with A=${a}${dual ? ` B=${b}` : ''} Y=${y}`}
      >
        {/* Input A */}
        <line
          x1="30"
          y1={dual ? 75 : 100}
          x2={gate === 'XOR' || gate === 'XNOR' ? 118 : 120}
          y2={dual ? 75 : 100}
          stroke={a ? ACTIVE : INK}
          strokeWidth={2}
        />
        <BitDot cx={30} cy={dual ? 75 : 100} on={a === 1} />
        <text
          x="30"
          y={dual ? 62 : 87}
          textAnchor="middle"
          className="fill-accent"
          fontSize="11"
          fontWeight="600"
        >
          A={a}
        </text>

        {dual ? (
          <>
            <line
              x1="30"
              y1="125"
              x2={gate === 'XOR' || gate === 'XNOR' ? 118 : 120}
              y2="125"
              stroke={b ? ACTIVE : INK}
              strokeWidth={2}
            />
            <BitDot cx={30} cy={125} on={b === 1} />
            <text
              x="30"
              y="145"
              textAnchor="middle"
              className="fill-accent"
              fontSize="11"
              fontWeight="600"
            >
              B={b}
            </text>
          </>
        ) : null}

        <GateBody gate={gate} />

        <text
          x="160"
          y="38"
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize="11"
        >
          {gate}
        </text>

        {/* Output */}
        <line
          x1={wireX}
          y1="100"
          x2="300"
          y2="100"
          stroke={y ? ACTIVE : INK}
          strokeWidth={2}
        />
        <BitDot cx={300} cy={100} on={y === 1} />
        <text
          x="300"
          y="87"
          textAnchor="middle"
          className="fill-accent"
          fontSize="11"
          fontWeight="600"
        >
          Y={y}
        </text>
      </svg>
    </div>
  );
}
