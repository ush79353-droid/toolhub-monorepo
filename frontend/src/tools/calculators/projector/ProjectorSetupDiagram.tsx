/** Simple SVG: screen, seat cone, and throw line for the guide article. */

export function ProjectorSetupDiagram() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 180"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Diagram of projector screen width, viewing distance, and throw distance"
      >
        <rect
          x="300"
          y="30"
          width="14"
          height="100"
          rx="2"
          className="fill-primary/80"
        />
        <text x="292" y="150" className="fill-current text-[10px]">
          Screen
        </text>
        <line
          x1="40"
          y1="80"
          x2="300"
          y2="80"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="120" y="72" className="fill-current text-[10px]">
          Throw distance
        </text>
        <circle cx="40" cy="80" r="8" className="fill-sky-600" />
        <text x="18" y="105" className="fill-current text-[10px]">
          Projector
        </text>
        <path
          d="M160 150 L300 40 L300 120 Z"
          className="fill-sky-200/50 stroke-sky-700"
          strokeWidth="1"
        />
        <text x="175" y="168" className="fill-current text-[10px]">
          Viewing cone (HFOV)
        </text>
        <circle cx="160" cy="150" r="5" className="fill-accent" />
        <text x="130" y="142" className="fill-current text-[10px]">
          Seat
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Throw distance runs projector-to-screen; seating distance sets
        horizontal field of view for a given screen width.
      </figcaption>
    </figure>
  );
}
