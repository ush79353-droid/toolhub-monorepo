import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  GroutGapIllustration,
  LayoutPatternIllustration,
  OverlapIllustration,
} from './TileDiagrams';
import { TILE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-6 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function TileGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="tile-gap" className={h2}>
        Gap Size
      </h2>
      <p className={p}>
        Floor and wall tiles are usually installed with gaps because individual
        tiles are rarely perfectly identical. Grout fills those spaces, absorbs
        small size variation, and allows for expansion.
      </p>
      <p className={p}>
        Larger gaps reduce the number of tiles needed for a given area (each
        “slot” is wider). Overlap can be modeled with a negative gap value in
        this calculator, as long as effective tile dimensions stay positive.
      </p>
      <GroutGapIllustration />
      <OverlapIllustration />
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/flooring-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Flooring Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/paint-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Paint Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/wall-square-footage-calculator"
          className="font-medium underline-offset-2 hover:underline"
        >
          Wall Square Footage Calculator
        </Link>
      </div>

      <h2 id="tile-install" className={h2}>
        Tile Installation Options
      </h2>

      <h3 id="tile-size" className={h3}>
        Size
      </h3>
      <p className={p}>
        Tiles range from small mosaics to large-format slabs. Smaller tiles
        follow curves more easily but need more grout lines; large tiles look
        expansive but can increase cutting and handling effort.
      </p>

      <h3 id="tile-material" className={h3}>
        Material
      </h3>
      <p className={p}>
        Common materials include ceramic, porcelain, glass, quarry, and natural
        stone. Each has different porosity, hardness, and recommended uses—there
        is no single best choice for every room.
      </p>

      <h3 id="tile-layout" className={h3}>
        Layout Pattern
      </h3>
      <p className={p}>
        Patterns change appearance and often wastage. Straight grids align rows
        and columns; running bond offsets rows; herringbone angles rectangles;
        diagonal rotates the field. Complex patterns usually need more cut
        pieces than a simple area estimate.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {(
          [
            'straight',
            'running-bond',
            'herringbone',
            'diagonal',
          ] as const
        ).map((pattern) => (
          <div
            key={pattern}
            className="rounded-xl border border-border bg-muted/10 px-3 py-3"
          >
            <p className="text-sm font-medium capitalize text-accent">
              {pattern.replace('-', ' ')}
            </p>
            <LayoutPatternIllustration pattern={pattern} />
          </div>
        ))}
      </div>

      <h2 id="tile-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TILE_FAQS]} />
      </div>
    </article>
  );
}
