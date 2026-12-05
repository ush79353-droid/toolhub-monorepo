'use client';

import type { OpAmpType } from './types';

interface Props {
  type: OpAmpType;
  rinLabel: string;
  rfLabel: string;
}

function OpAmpTriangle({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y - 36} ${x},${y + 36} ${x + 70},${y}`}
        fill="#f8fafc"
        stroke="#163c43"
        strokeWidth="2"
      />
      <text
        x={x + 8}
        y={y - 14}
        className="fill-muted-foreground"
        fontSize="12"
        fontWeight="600"
      >
        −
      </text>
      <text
        x={x + 8}
        y={y + 22}
        className="fill-muted-foreground"
        fontSize="12"
        fontWeight="600"
      >
        +
      </text>
    </g>
  );
}

function Ground({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 10} stroke="#163c43" strokeWidth="2" />
      <line
        x1={x - 12}
        y1={y + 10}
        x2={x + 12}
        y2={y + 10}
        stroke="#163c43"
        strokeWidth="2"
      />
      <line
        x1={x - 8}
        y1={y + 16}
        x2={x + 8}
        y2={y + 16}
        stroke="#163c43"
        strokeWidth="2"
      />
      <line
        x1={x - 4}
        y1={y + 22}
        x2={x + 4}
        y2={y + 22}
        stroke="#163c43"
        strokeWidth="2"
      />
    </g>
  );
}

/** Horizontal resistor zig-zag between x1 and x2 at y. */
function HResistor({
  x1,
  x2,
  y,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
}) {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <line x1={x1} y1={y} x2={x1 + 10} y2={y} stroke="#163c43" strokeWidth="2" />
      <polyline
        points={`${x1 + 10},${y} ${x1 + 16},${y - 7} ${x1 + 26},${y + 7} ${x1 + 36},${y - 7} ${x1 + 46},${y + 7} ${x1 + 52},${y}`}
        fill="none"
        stroke="#163c43"
        strokeWidth="2"
      />
      <line x1={x1 + 52} y1={y} x2={x2} y2={y} stroke="#163c43" strokeWidth="2" />
      <text
        x={mid}
        y={y - 12}
        textAnchor="middle"
        className="fill-accent"
        fontSize="11"
        fontWeight="600"
      >
        {label}
      </text>
    </g>
  );
}

/** Vertical resistor zig-zag between y1 and y2 at x. */
function VResistor({
  x,
  y1,
  y2,
  label,
}: {
  x: number;
  y1: number;
  y2: number;
  label: string;
}) {
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y1 + 10} stroke="#163c43" strokeWidth="2" />
      <polyline
        points={`${x},${y1 + 10} ${x - 7},${y1 + 16} ${x + 7},${y1 + 26} ${x - 7},${y1 + 36} ${x + 7},${y1 + 46} ${x},${y1 + 52}`}
        fill="none"
        stroke="#163c43"
        strokeWidth="2"
      />
      <line x1={x} y1={y1 + 52} x2={x} y2={y2} stroke="#163c43" strokeWidth="2" />
      <text
        x={x + 14}
        y={(y1 + y2) / 2 + 4}
        className="fill-accent"
        fontSize="11"
        fontWeight="600"
      >
        {label}
      </text>
    </g>
  );
}

export function OpAmpCircuitDiagram({ type, rinLabel, rfLabel }: Props) {
  if (type === 'inverting') {
    return (
      <div className="rounded-xl border border-border bg-white px-2 py-3">
        <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
          Inverting op-amp
        </p>
        <svg
          viewBox="0 0 400 210"
          className="h-auto w-full"
          role="img"
          aria-label="Inverting amplifier: Vin through Rin to inverting input, Rf feedback, non-inverting grounded"
        >
          <text x="16" y="54" className="fill-accent" fontSize="12" fontWeight="600">
            Vin
          </text>
          <line x1="40" y1="60" x2="70" y2="60" stroke="#163c43" strokeWidth="2" />
          <HResistor x1={70} x2={160} y={60} label={`Rin ${rinLabel}`} />
          <line x1="160" y1="60" x2="190" y2="60" stroke="#163c43" strokeWidth="2" />
          <circle cx="190" cy="60" r="2.5" fill="#163c43" />
          <OpAmpTriangle x={190} y={94} />

          <line x1="190" y1="60" x2="190" y2="28" stroke="#163c43" strokeWidth="2" />
          <line x1="190" y1="28" x2="300" y2="28" stroke="#163c43" strokeWidth="2" />
          <HResistor x1={210} x2={280} y={28} label={`Rf ${rfLabel}`} />
          <line x1="300" y1="28" x2="300" y2="94" stroke="#163c43" strokeWidth="2" />
          <circle cx="300" cy="94" r="2.5" fill="#163c43" />

          <line x1="190" y1="118" x2="160" y2="118" stroke="#163c43" strokeWidth="2" />
          <line x1="160" y1="118" x2="160" y2="155" stroke="#163c43" strokeWidth="2" />
          <Ground x={160} y={155} />
          <text x="118" y="178" className="fill-muted-foreground" fontSize="10">
            GND
          </text>

          <line x1="260" y1="94" x2="350" y2="94" stroke="#163c43" strokeWidth="2" />
          <text x="356" y="98" className="fill-accent" fontSize="12" fontWeight="600">
            Vout
          </text>
          <text x="190" y="200" className="fill-muted-foreground" fontSize="10">
            (−) inverting · (+) non-inverting
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
        Non-inverting op-amp
      </p>
      <svg
        viewBox="0 0 400 230"
        className="h-auto w-full"
        role="img"
        aria-label="Non-inverting amplifier: Vin on non-inverting input, Rf feedback and Rin to ground"
      >
        <text x="16" y="132" className="fill-accent" fontSize="12" fontWeight="600">
          Vin
        </text>
        <line x1="40" y1="140" x2="190" y2="140" stroke="#163c43" strokeWidth="2" />
        <OpAmpTriangle x={190} y={104} />

        <line x1="260" y1="104" x2="310" y2="104" stroke="#163c43" strokeWidth="2" />
        <circle cx="310" cy="104" r="2.5" fill="#163c43" />
        <line x1="310" y1="104" x2="310" y2="36" stroke="#163c43" strokeWidth="2" />
        <line x1="310" y1="36" x2="190" y2="36" stroke="#163c43" strokeWidth="2" />
        <HResistor x1={210} x2={290} y={36} label={`Rf ${rfLabel}`} />
        <line x1="190" y1="36" x2="190" y2="78" stroke="#163c43" strokeWidth="2" />
        <circle cx="190" cy="36" r="2.5" fill="#163c43" />

        <line x1="190" y1="36" x2="130" y2="36" stroke="#163c43" strokeWidth="2" />
        <line x1="130" y1="36" x2="130" y2="70" stroke="#163c43" strokeWidth="2" />
        <VResistor x={130} y1={70} y2={160} label={`Rin ${rinLabel}`} />
        <Ground x={130} y={160} />
        <text x="88" y="188" className="fill-muted-foreground" fontSize="10">
          GND
        </text>

        <line x1="310" y1="104" x2="360" y2="104" stroke="#163c43" strokeWidth="2" />
        <text x="366" y="108" className="fill-accent" fontSize="12" fontWeight="600">
          Vout
        </text>
        <text x="190" y="218" className="fill-muted-foreground" fontSize="10">
          (−) inverting · (+) non-inverting
        </text>
      </svg>
    </div>
  );
}
