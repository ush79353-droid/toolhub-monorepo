'use client';

import { formatResistance, formatVoltage } from './calculation';

interface Props {
  r1Ohm: number;
  r2Ohm: number;
  vout: number;
  vinLabel: string;
}

export function Lm317CircuitDiagram({
  r1Ohm,
  r2Ohm,
  vout,
  vinLabel,
}: Props) {
  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
        LM317 resistor network
      </p>
      <svg
        viewBox="0 0 360 220"
        className="h-auto w-full"
        role="img"
        aria-label="LM317 with R1 between OUT and ADJ and R2 from ADJ to ground"
      >
        {/* Vin rail */}
        <line x1="40" y1="40" x2="120" y2="40" stroke="#163c43" strokeWidth="2" />
        <text x="40" y="28" className="fill-accent" fontSize="11">
          Vin {vinLabel}
        </text>

        {/* LM317 box */}
        <rect
          x="120"
          y="55"
          width="90"
          height="90"
          rx="6"
          fill="#f8fafc"
          stroke="#163c43"
          strokeWidth="2"
        />
        <text
          x="165"
          y="88"
          textAnchor="middle"
          className="fill-accent"
          fontSize="12"
          fontWeight="600"
        >
          LM317
        </text>
        <text x="128" y="112" className="fill-muted-foreground" fontSize="10">
          IN
        </text>
        <text x="128" y="132" className="fill-muted-foreground" fontSize="10">
          ADJ
        </text>
        <text
          x="200"
          y="112"
          textAnchor="end"
          className="fill-muted-foreground"
          fontSize="10"
        >
          OUT
        </text>

        {/* IN connection */}
        <line x1="120" y1="40" x2="120" y2="70" stroke="#163c43" strokeWidth="2" />
        <circle cx="120" cy="70" r="2.5" fill="#163c43" />

        {/* OUT rail */}
        <line x1="210" y1="108" x2="300" y2="108" stroke="#163c43" strokeWidth="2" />
        <text x="300" y="100" textAnchor="end" className="fill-accent" fontSize="11">
          Vout {formatVoltage(vout)}
        </text>
        <text x="248" y="98" className="fill-primary" fontSize="10">
          Vref≈1.25V
        </text>

        {/* R1 between OUT and ADJ */}
        <path
          d="M210 108 L210 78 L248 78"
          fill="none"
          stroke="#163c43"
          strokeWidth="2"
        />
        <rect
          x="248"
          y="68"
          width="44"
          height="20"
          rx="3"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="1.5"
        />
        <text
          x="270"
          y="82"
          textAnchor="middle"
          className="fill-sky-900"
          fontSize="9"
          fontWeight="600"
        >
          R1
        </text>
        <path
          d="M292 78 L310 78 L310 128 L165 128"
          fill="none"
          stroke="#163c43"
          strokeWidth="2"
        />
        <text x="250" y="60" textAnchor="middle" className="fill-muted-foreground" fontSize="9">
          {formatResistance(r1Ohm)}
        </text>

        {/* ADJ pin mark */}
        <circle cx="165" cy="128" r="2.5" fill="#163c43" />

        {/* R2 to ground */}
        <line x1="165" y1="128" x2="165" y2="155" stroke="#163c43" strokeWidth="2" />
        <rect
          x="145"
          y="155"
          width="40"
          height="22"
          rx="3"
          fill="#fef3c7"
          stroke="#d97706"
          strokeWidth="1.5"
        />
        <text
          x="165"
          y="170"
          textAnchor="middle"
          className="fill-amber-900"
          fontSize="9"
          fontWeight="600"
        >
          R2
        </text>
        <text x="190" y="170" className="fill-muted-foreground" fontSize="9">
          {formatResistance(r2Ohm)}
        </text>
        <line x1="165" y1="177" x2="165" y2="200" stroke="#163c43" strokeWidth="2" />
        {/* Ground symbol */}
        <line x1="150" y1="200" x2="180" y2="200" stroke="#163c43" strokeWidth="2" />
        <line x1="155" y1="206" x2="175" y2="206" stroke="#163c43" strokeWidth="2" />
        <line x1="160" y1="212" x2="170" y2="212" stroke="#163c43" strokeWidth="2" />
      </svg>
    </div>
  );
}
