import type { AssemblyType, PanelCut } from './types';

const boxClass = 'mt-3 rounded-xl border border-border bg-white/80 p-3';

export function EnclosureDiagram({ assembly }: { assembly: AssemblyType }) {
  const highlight =
    assembly === 'sides-outer'
      ? 'Sides span full depth'
      : assembly === 'front-rear-outer'
        ? 'Front/rear span full width'
        : 'Top/bottom span full footprint';

  return (
    <div className={boxClass}>
      <p className="text-xs font-medium text-accent">{highlight}</p>
      <svg
        viewBox="0 0 280 140"
        role="img"
        aria-label="Speaker enclosure orientation diagram"
        className="mt-2 h-auto w-full"
      >
        <rect
          x="40"
          y="30"
          width="160"
          height="90"
          className="fill-sky-50 stroke-accent"
          strokeWidth="2"
        />
        <text x="95" y="78" className="fill-accent text-[11px]">
          W
        </text>
        <text x="20" y="80" className="fill-accent text-[11px]">
          H
        </text>
        <line
          x1="200"
          y1="30"
          x2="240"
          y2="10"
          className="stroke-muted-foreground"
          strokeWidth="1.5"
        />
        <line
          x1="200"
          y1="120"
          x2="240"
          y2="100"
          className="stroke-muted-foreground"
          strokeWidth="1.5"
        />
        <line
          x1="40"
          y1="30"
          x2="80"
          y2="10"
          className="stroke-muted-foreground"
          strokeWidth="1.5"
        />
        <polyline
          points="80,10 240,10 240,100 200,120"
          fill="none"
          className="stroke-primary"
          strokeWidth="1.5"
        />
        <text x="210" y="60" className="fill-primary text-[11px]">
          D
        </text>
      </svg>
    </div>
  );
}

export function PanelDiagrams({
  assembly,
  panels,
}: {
  assembly: AssemblyType;
  panels: readonly PanelCut[];
}) {
  const fr = panels.find((p) => p.role === 'front-rear');
  const sides = panels.find((p) => p.role === 'sides');
  const tb = panels.find((p) => p.role === 'top-bottom');

  return (
    <div className="grid gap-2 sm:grid-cols-3">
      <MiniPanel
        title="Front / rear"
        subtitle={fr ? `${fr.dimALabel} × ${fr.dimBLabel}` : '—'}
        accent={assembly === 'front-rear-outer'}
      />
      <MiniPanel
        title="Sides"
        subtitle={sides ? `${sides.dimALabel} × ${sides.dimBLabel}` : '—'}
        accent={assembly === 'sides-outer'}
      />
      <MiniPanel
        title="Top / bottom"
        subtitle={tb ? `${tb.dimALabel} × ${tb.dimBLabel}` : '—'}
        accent={assembly === 'top-bottom-outer'}
      />
    </div>
  );
}

function MiniPanel({
  title,
  subtitle,
  accent,
}: {
  title: string;
  subtitle: string;
  accent: boolean;
}) {
  return (
    <div
      className={`rounded-lg border px-2 py-2 text-center ${
        accent
          ? 'border-primary/40 bg-primary/10'
          : 'border-border bg-white/70'
      }`}
    >
      <svg viewBox="0 0 80 54" className="mx-auto h-12 w-full" aria-hidden>
        <rect
          x="12"
          y="8"
          width="56"
          height="38"
          rx="2"
          className="fill-sky-50 stroke-accent"
          strokeWidth="2"
        />
      </svg>
      <p className="text-[11px] font-semibold text-accent">{title}</p>
      <p className="font-mono text-[10px] text-muted-foreground">{subtitle}</p>
    </div>
  );
}
