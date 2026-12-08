import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  TvScreenSizeDiagram,
  TvViewingDistanceDiagram,
} from './TvSizeDiagrams';
import { EXAMPLES, RESOLUTION_LIST, TVS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'tv-mounting-height-calculator',
    label: 'TV Mounting Height Calculator',
  },
  { slug: 'screen-size-calculator', label: 'Screen Size Calculator' },
  { slug: 'projector-calculator', label: 'Projector Calculator' },
  {
    slug: 'ppi-calculator-pixels-per-inch',
    label: 'PPI Calculator',
  },
  {
    slug: 'resolution-scale-calculator',
    label: 'Resolution Scale Calculator',
  },
] as const;

export function TvSizeGuideArticle() {
  const { widthCm, heightCm, dopt, dmin, ppi } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="tvs-res" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is TV resolution?
        </h2>
        <p className="mt-3">
          Resolution is the pixel grid that builds the image — horizontal ×
          vertical samples. More pixels can look sharper at the same size, but
          seating distance, content quality, and panel processing also matter.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {RESOLUTION_LIST.map((row) => (
            <li key={row.label}>
              <strong>{row.label}</strong> — {row.pixels} pixels (16:9
              profile).
            </li>
          ))}
        </ul>
        <div className={calloutClass}>
          Sit farther and the eye may not resolve individual pixels even on
          lower PPI sets; sit closer and higher resolution helps more.
        </div>
      </section>

      <section id="tvs-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are TV screen sizes?
        </h2>
        <p className="mt-3">
          Retail size is the diagonal. Physical width and height depend on
          aspect ratio (usually 16:9). The cabinet is larger than the lit panel.
        </p>
        <div className={formulaClass}>
          W = S × a / √(a² + b²)
          <br />
          H = S × b / √(a² + b²)
        </div>
        <TvScreenSizeDiagram />
      </section>

      <section id="tvs-distance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate the ideal TV distance?
        </h2>
        <p className="mt-3">
          Optimal distance fills a chosen horizontal field of view θ across the
          screen width. Larger screens or narrower angles push the seat back.
        </p>
        <div className={formulaClass}>
          Dopt = W / (2 tan(θ / 2))
        </div>
        <p className="mt-3">
          Minimum distance in this tool is a{' '}
          <em>pixel-visibility</em> estimate: pixel pitch P = W/Nh and Dmin =
          P / (2 tan(α/2)) with α = 1′ (20/20-style acuity). It is not the same
          as a comfort or cinema recommendation.
        </p>
        <TvViewingDistanceDiagram />
      </section>

      <section id="tvs-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          TV distance and TV screen size calculations example
        </h2>
        <p className="mt-3">
          45-inch · 1080p · 16:9 · 30° viewing angle:
        </p>
        <div className={formulaClass}>
          S = 45 × 0.0254 = 1.143 m
          <br />
          W ≈ {widthCm.toFixed(1)} cm · H ≈ {heightCm.toFixed(1)} cm
          <br />
          Dopt ≈ {dopt.toFixed(2)} m
          <br />
          PPI ≈ {ppi.toFixed(1)}
          <br />
          Dmin (1′ acuity) ≈ {dmin.toFixed(2)} m
        </div>
        <p className="mt-3">
          PPI = √(Nh² + Nv²) / Sin. Same diagonal at 4K raises PPI and lowers
          Dmin because pixels are smaller.
        </p>
      </section>

      <section id="tvs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TVS_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
