import {
  convertMillimetersToSelectedUnit,
  formatStairAngle,
} from './calculation';
import type { LengthUnit, MountMode, StairResult } from './types';

function fmt(mm: number | undefined | null, unit: LengthUnit): string {
  if (mm == null || !Number.isFinite(mm)) return '—';
  return `${Number(convertMillimetersToSelectedUnit(mm, unit).toPrecision(4))} ${unit}`;
}

export function BasicStairDiagram({ result }: { result: StairResult | null }) {
  const unit = result?.displayUnit ?? 'cm';
  return (
    <svg
      viewBox="0 0 360 220"
      className="h-48 w-full max-w-lg"
      role="img"
      aria-label="Side view of a staircase showing rise, run, stringer, and angle"
    >
      <rect x="4" y="4" width="352" height="212" rx="12" fill="#F8FAFC" stroke="#CBD5E1" />
      {/* floors */}
      <line x1="24" y1="180" x2="200" y2="180" stroke="#64748B" strokeWidth="4" />
      <line x1="200" y1="40" x2="336" y2="40" stroke="#64748B" strokeWidth="4" />
      {/* stringer */}
      <line x1="48" y1="180" x2="280" y2="40" stroke="#0EA5E9" strokeWidth="3" />
      {/* steps sketch */}
      <polyline
        points="48,180 90,180 90,145 132,145 132,110 174,110 174,75 216,75 216,40 280,40"
        fill="none"
        stroke="#163C43"
        strokeWidth="2"
      />
      <text x="100" y="198" className="fill-accent text-[10px]">
        run {result ? fmt(result.individualRunMm, unit) : ''}
      </text>
      <text x="12" y="160" className="fill-accent text-[10px]">
        rise
      </text>
      <text x="12" y="172" className="fill-accent text-[10px]">
        {result ? fmt(result.individualRiseMm, unit) : ''}
      </text>
      <text x="220" y="120" className="fill-sky-700 text-[10px] font-semibold">
        stringer {result ? fmt(result.stringerLengthMm, unit) : ''}
      </text>
      <text x="250" y="70" className="fill-amber-800 text-[10px] font-semibold">
        θ {result ? formatStairAngle(result.angleDegrees) : ''}
      </text>
      <text x="40" y="30" className="fill-slate-600 text-[10px]">
        total rise {result ? fmt(result.totalRiseMm, unit) : ''}
      </text>
      <text x="40" y="210" className="fill-slate-600 text-[10px]">
        total run {result ? fmt(result.totalRunMm, unit) : ''}
      </text>
    </svg>
  );
}

export function ComprehensiveStairDiagram({
  result,
}: {
  result: StairResult | null;
}) {
  const unit = result?.displayUnit ?? 'cm';
  return (
    <svg
      viewBox="0 0 380 240"
      className="h-52 w-full max-w-lg"
      role="img"
      aria-label="Comprehensive stair side view with floor opening and headroom"
    >
      <rect x="4" y="4" width="372" height="232" rx="12" fill="#F8FAFC" stroke="#CBD5E1" />
      <rect x="40" y="36" width="300" height="14" fill="#CBD5E1" />
      <text x="48" y="30" className="fill-slate-600 text-[9px]">
        floor / opening
      </text>
      <line x1="40" y1="200" x2="180" y2="200" stroke="#64748B" strokeWidth="4" />
      <polyline
        points="60,200 100,200 100,165 140,165 140,130 180,130 180,95 220,95 220,60 300,60"
        fill="none"
        stroke="#163C43"
        strokeWidth="2"
      />
      <line x1="60" y1="200" x2="300" y2="50" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 3" />
      {result?.estimatedOpeningMm != null ? (
        <text x="150" y="24" className="fill-amber-800 text-[9px] font-semibold">
          approx. opening {fmt(result.estimatedOpeningMm, unit)}
        </text>
      ) : (
        <text x="150" y="24" className="fill-slate-500 text-[9px]">
          enable headroom for opening estimate
        </text>
      )}
      <text x="48" y="220" className="fill-accent text-[9px]">
        total run {result ? fmt(result.totalRunMm, unit) : ''}
      </text>
      <text x="300" y="100" className="fill-accent text-[9px]">
        rise {result ? fmt(result.totalRiseMm, unit) : ''}
      </text>
    </svg>
  );
}

export function MountDiagram({ mode }: { mode: MountMode }) {
  const flush = mode === 'flush';
  return (
    <svg
      viewBox="0 0 260 120"
      className="mt-2 h-28 w-full max-w-sm"
      role="img"
      aria-label={flush ? 'Flush stringer mount' : 'Standard stringer mount'}
    >
      <rect x="8" y="8" width="244" height="104" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      <rect x="30" y="30" width="18" height="60" fill="#94A3B8" />
      <line
        x1={flush ? 48 : 56}
        y1="80"
        x2="200"
        y2="30"
        stroke="#0EA5E9"
        strokeWidth="4"
      />
      <text x="60" y="100" className="fill-accent text-[10px] font-semibold">
        {flush ? 'Flush mount' : 'Standard mount'}
      </text>
    </svg>
  );
}
