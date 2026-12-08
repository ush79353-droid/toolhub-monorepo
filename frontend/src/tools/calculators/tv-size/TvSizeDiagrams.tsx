/** Original educational diagrams — screen dims and viewing geometry. */

export function TvScreenSizeDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 360 200"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Television rectangle with diagonal S, width W, height H at 16:9"
      >
        <rect
          x="60"
          y="40"
          width="240"
          height="135"
          rx="6"
          className="fill-primary/10 stroke-primary"
          strokeWidth="2"
        />
        <line
          x1="60"
          y1="175"
          x2="300"
          y2="40"
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="160" y="100" className="fill-sky-800 text-[11px]">
          S (diagonal)
        </text>
        <text x="155" y="192" className="fill-current text-[11px]">
          W (width)
        </text>
        <text x="310" y="115" className="fill-current text-[11px]">
          H
        </text>
        <text x="70" y="30" className="fill-current text-[11px]">
          16:9 panel
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Diagonal S is marketed size; width W and height H follow from aspect
        ratio.
      </figcaption>
    </figure>
  );
}

export function TvViewingDistanceDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 400 200"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Viewer on sofa looking at TV with screen width W, distance D, and viewing angle theta"
      >
        <line
          x1="20"
          y1="170"
          x2="380"
          y2="170"
          className="stroke-current"
          strokeWidth="2"
        />
        <rect
          x="40"
          y="120"
          width="60"
          height="50"
          rx="5"
          className="fill-muted stroke-current"
          strokeWidth="1.5"
        />
        <circle cx="70" cy="105" r="5" className="fill-primary" />
        <rect
          x="300"
          y="55"
          width="50"
          height="90"
          rx="4"
          className="fill-primary/15 stroke-primary"
          strokeWidth="2"
        />
        <line
          x1="70"
          y1="105"
          x2="300"
          y2="70"
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <line
          x1="70"
          y1="105"
          x2="300"
          y2="130"
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="150" y="188" className="fill-current text-[11px]">
          Dopt
        </text>
        <text x="200" y="85" className="fill-sky-800 text-[11px]">
          θ
        </text>
        <text x="312" y="50" className="fill-current text-[10px]">
          W
        </text>
        <text x="48" y="115" className="fill-current text-[10px]">
          Viewer
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Optimal distance follows Dopt = W / (2 tan(θ/2)) for horizontal FOV θ.
      </figcaption>
    </figure>
  );
}
