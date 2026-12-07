import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COC_TABLE, EXAMPLES, HYPERFOCAL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'depth-of-field-calculator', label: 'Depth of Field Calculator' },
  { slug: 'focal-length-calculator', label: 'Focal Length Calculator' },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  { slug: 'exposure-calculator', label: 'Exposure Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
] as const;

function HyperfocalSceneDiagram() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4">
      <svg
        viewBox="0 0 340 150"
        className="mx-auto h-auto w-full max-w-lg"
        role="img"
        aria-label="Camera, near focus limit, hyperfocal focus distance, and infinity"
      >
        <line x1="24" y1="78" x2="320" y2="78" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="14" y="64" width="18" height="28" rx="2" fill="#087E8B" />
        <text x="23" y="112" textAnchor="middle" className="fill-accent" fontSize="9">
          Camera
        </text>
        <rect
          x="70"
          y="58"
          width="230"
          height="40"
          fill="rgba(8,126,139,0.18)"
          stroke="#087E8B"
        />
        <line
          x1="70"
          y1="50"
          x2="70"
          y2="106"
          stroke="#0ea5e9"
          strokeWidth="2"
          strokeDasharray="3 2"
        />
        <text x="70" y="42" textAnchor="middle" className="fill-sky-700" fontSize="9">
          Near limit
        </text>
        <circle cx="160" cy="78" r="5" fill="#DC2626" />
        <text x="160" y="42" textAnchor="middle" className="fill-rose-700" fontSize="9">
          Hyperfocal H
        </text>
        <polygon points="310,70 322,78 310,86" fill="#16a34a" />
        <text x="312" y="112" textAnchor="middle" className="fill-green-700" fontSize="9">
          Infinity
        </text>
        <text x="170" y="138" textAnchor="middle" className="fill-slate-500" fontSize="9">
          Focus at H → acceptable sharpness from near limit to ∞
        </text>
      </svg>
    </div>
  );
}

export function HyperfocalDistanceGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="hf-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the hyperfocal distance?
        </h2>
        <p className="mt-3">
          Hyperfocal distance is the focus distance that maximizes depth of
          field for a given lens, aperture, and circle of confusion when
          infinity must stay acceptably sharp. Focus the lens at the
          hyperfocal distance H and the far limit reaches infinity while the
          near limit sits near H/2 (exactly Dn = H²/(2H − f) in the standard
          model).
        </p>
        <p className="mt-3">
          Photographers use hyperfocal focusing for landscapes, street scenes,
          and documentary work where both foreground interest and distant
          detail matter. Aperture, focal length, and CoC each shift H:
          stopping down lowers H; longer lenses raise it; a stricter (smaller)
          CoC also raises it.
        </p>
        <HyperfocalSceneDiagram />
        <div className={calloutClass}>
          Hyperfocal focusing does not make every plane optically perfect — it
          keeps blur within the chosen CoC. Pair this tool with the{' '}
          <Link
            href="/tools/depth-of-field-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Depth of Field Calculator
          </Link>{' '}
          when you need near/far limits for a subject that is not at H.
        </div>
      </section>

      <section id="hf-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use our hyperfocal distance calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select the camera sensor size (or enter a custom format).</li>
          <li>Enter the lens focal length and unit (mm by default).</li>
          <li>Choose an aperture preset or type a custom f-number.</li>
          <li>
            Confirm the circle of confusion — auto values follow sensor
            conventions; override when your viewing assumptions differ.
          </li>
          <li>Select the preferred result unit (mm, cm, m, in, or ft).</li>
          <li>Review hyperfocal distance, near limit, and far limit.</li>
          <li>
            Optionally open advanced settings to evaluate a custom focus
            distance instead of focusing at H.
          </li>
        </ol>
        <div className={calloutClass}>
          Changing sensor size or CoC changes H immediately. CoC is a sharpness
          convention tied to sensor diagonal / viewing assumptions — it is not
          the same thing as crop factor.
        </div>
      </section>

      <section id="hf-how-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find the hyperfocal distance
        </h2>
        <p className="mt-3">
          The standard thin-lens formula (all lengths in the same unit) is:
        </p>
        <div className={formulaClass}>H = f² / (N · c) + f</div>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <strong>H</strong> — hyperfocal distance
          </li>
          <li>
            <strong>f</strong> — lens focal length
          </li>
          <li>
            <strong>N</strong> — aperture f-number
          </li>
          <li>
            <strong>c</strong> — circle of confusion
          </li>
        </ul>
        <p className="mt-3 font-medium">Worked example</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Focal length f = {EXAMPLES.f} mm</li>
          <li>Aperture N = f/{EXAMPLES.N}</li>
          <li>Circle of confusion c = {EXAMPLES.c} mm</li>
        </ul>
        <div className={formulaClass}>
          H = {EXAMPLES.f}² / ({EXAMPLES.N} · {EXAMPLES.c}) + {EXAMPLES.f}
          <br />
          H = {EXAMPLES.f * EXAMPLES.f} / {EXAMPLES.N * EXAMPLES.c} +{' '}
          {EXAMPLES.f}
          <br />
          H ≈ {EXAMPLES.H_mm.toFixed(2)} mm ≈ {EXAMPLES.H_m.toFixed(2)} m
        </div>
        <p className="mt-3">
          Focused at that H, the near limit is about {EXAMPLES.near_display}{' '}
          and the far limit is infinity. Keep f and c in millimeters together —
          mixing units silently breaks the arithmetic.
        </p>
      </section>

      <section id="hf-coc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Circle of confusion
        </h2>
        <p className="mt-3">
          The circle of confusion (CoC) is the largest blur disk on the sensor
          that still looks acceptably sharp for an assumed output size and
          viewing distance. Smaller CoC values demand tighter sharpness and
          therefore produce a larger hyperfocal distance.
        </p>
        <p className="mt-3">
          Common tables approximate CoC as sensor diagonal ÷ 1500 (Zeiss-style).
          Full-frame often uses ≈ 0.029–0.030 mm. These are conventions, not
          manufacturer certifications — print size and viewing distance can
          justify a different value.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Sensor</th>
                <th className="px-3 py-2 font-medium">Approx. size</th>
                <th className="px-3 py-2 font-medium">Typical CoC</th>
              </tr>
            </thead>
            <tbody>
              {COC_TABLE.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2">{row.label}</td>
                  <td className="px-3 py-2 tabular-nums">{row.size}</td>
                  <td className="px-3 py-2 tabular-nums">{row.cocMm} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="hf-aperture-focal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How aperture and focal length affect hyperfocal distance
        </h2>
        <p className="mt-3">
          Because H scales with f² / (N·c), aperture and focal length dominate
          practical landscape decisions. Smaller apertures (larger N) shrink H;
          longer focal lengths raise it quickly.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Settings (c = 0.03 mm)</th>
                <th className="px-3 py-2 font-medium">Hyperfocal H</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-2">50 mm · f/8</td>
                <td className="px-3 py-2 tabular-nums">
                  ≈ {EXAMPLES.H_m.toFixed(2)} m
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">50 mm · f/16</td>
                <td className="px-3 py-2 tabular-nums">
                  ≈ {EXAMPLES.H_f16_m.toFixed(2)} m
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">24 mm · f/8</td>
                <td className="px-3 py-2 tabular-nums">
                  ≈ {EXAMPLES.H_24_m.toFixed(2)} m
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Wide lenses at moderate apertures keep H manageable for handheld
          landscapes. Telephotos need more stopping down — or acceptance that
          infinity may fall outside DoF if you prioritize a close subject.
        </p>
      </section>

      <section id="hf-other-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Other photography tools
        </h2>
        <p className="mt-3">
          Continue with these Omega photography calculators:
        </p>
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

      <section id="hf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HYPERFOCAL_FAQS]} />
        </div>
      </section>
    </div>
  );
}
