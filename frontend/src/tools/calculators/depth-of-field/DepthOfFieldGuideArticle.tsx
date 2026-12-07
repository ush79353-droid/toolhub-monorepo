import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DOF_FAQS, EXAMPLES } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  {
    slug: 'blink-free-photo-calculator',
    label: 'Blink-free Photo Calculator',
  },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
] as const;

function ShallowDeepDiagram() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4">
      <svg
        viewBox="0 0 320 160"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Shallow versus deep depth of field comparison"
      >
        <text x="80" y="18" textAnchor="middle" className="fill-accent" fontSize="11" fontWeight="600">
          Shallow DoF
        </text>
        <rect x="20" y="30" width="120" height="100" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x="55" y="55" width="50" height="50" fill="#087E8B" opacity="0.85" />
        <rect x="20" y="30" width="35" height="100" fill="#94a3b8" opacity="0.45" />
        <rect x="105" y="30" width="35" height="100" fill="#94a3b8" opacity="0.45" />
        <text x="80" y="145" textAnchor="middle" className="fill-slate-500" fontSize="9">
          Subject sharp · BG soft
        </text>
        <text x="240" y="18" textAnchor="middle" className="fill-accent" fontSize="11" fontWeight="600">
          Deep DoF
        </text>
        <rect x="180" y="30" width="120" height="100" fill="#ecfdf5" stroke="#86efac" />
        <rect x="195" y="45" width="30" height="70" fill="#087E8B" opacity="0.7" />
        <rect x="230" y="50" width="30" height="60" fill="#0ea5e9" opacity="0.7" />
        <rect x="265" y="55" width="25" height="50" fill="#16a34a" opacity="0.7" />
        <text x="240" y="145" textAnchor="middle" className="fill-slate-500" fontSize="9">
          Near → far stay sharp
        </text>
      </svg>
    </div>
  );
}

function CocDiagram() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4">
      <svg
        viewBox="0 0 320 140"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Lens focusing light onto a sensor with an acceptable circle of confusion"
      >
        <ellipse cx="50" cy="70" rx="14" ry="28" fill="none" stroke="#087E8B" strokeWidth="2" />
        <text x="50" y="115" textAnchor="middle" className="fill-accent" fontSize="9">
          Lens
        </text>
        <line x1="64" y1="50" x2="240" y2="62" stroke="#64748b" strokeWidth="1.5" />
        <line x1="64" y1="70" x2="240" y2="70" stroke="#087E8B" strokeWidth="1.5" />
        <line x1="64" y1="90" x2="240" y2="78" stroke="#64748b" strokeWidth="1.5" />
        <rect x="240" y="40" width="8" height="60" fill="#0f172a" />
        <text x="255" y="55" className="fill-accent" fontSize="9">
          Sensor
        </text>
        <circle cx="244" cy="70" r="8" fill="none" stroke="#DC2626" strokeWidth="2" />
        <text x="255" y="85" className="fill-rose-700" fontSize="9">
          CoC limit
        </text>
      </svg>
    </div>
  );
}

function RangeDiagram() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4">
      <svg
        viewBox="0 0 320 100"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Camera, near limit, focus, and far limit along a line"
      >
        <line x1="30" y1="50" x2="300" y2="50" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="20" y="38" width="16" height="24" fill="#087E8B" rx="2" />
        <rect x="90" y="35" width="100" height="30" fill="rgba(8,126,139,0.2)" stroke="#087E8B" />
        <line x1="90" y1="30" x2="90" y2="70" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="150" cy="50" r="5" fill="#DC2626" />
        <line x1="190" y1="30" x2="190" y2="70" stroke="#16a34a" strokeWidth="2" strokeDasharray="3 2" />
        <text x="90" y="22" textAnchor="middle" className="fill-sky-700" fontSize="9">Near</text>
        <text x="150" y="22" textAnchor="middle" className="fill-rose-700" fontSize="9">Focus</text>
        <text x="190" y="22" textAnchor="middle" className="fill-green-700" fontSize="9">Far</text>
      </svg>
    </div>
  );
}

function ApertureCompareDiagram() {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-muted/40 text-accent">
          <tr>
            <th className="px-3 py-2 font-semibold">Aperture</th>
            <th className="px-3 py-2 font-semibold">Typical DoF feel</th>
            <th className="px-3 py-2 font-semibold">Use case</th>
          </tr>
        </thead>
        <tbody className="text-muted-foreground">
          <tr className="border-t border-border">
            <td className="px-3 py-2">f/1.8</td>
            <td className="px-3 py-2">Very shallow</td>
            <td className="px-3 py-2">Portraits, subject isolation</td>
          </tr>
          <tr className="border-t border-border">
            <td className="px-3 py-2">f/4</td>
            <td className="px-3 py-2">Moderate</td>
            <td className="px-3 py-2">Groups, street, available light</td>
          </tr>
          <tr className="border-t border-border">
            <td className="px-3 py-2">f/8</td>
            <td className="px-3 py-2">Deep</td>
            <td className="px-3 py-2">Landscapes, products</td>
          </tr>
          <tr className="border-t border-border">
            <td className="px-3 py-2">f/16</td>
            <td className="px-3 py-2">Very deep</td>
            <td className="px-3 py-2">Near–far landscapes (watch diffraction)</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function DepthOfFieldGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Depth of Field Calculator estimates how much of a scene stays
          acceptably sharp for your sensor’s circle of confusion, lens focal
          length, aperture, and focusing distance. Photographers and filmmakers
          use it to plan portraits, landscapes, and hyperfocal focus without
          guessing near and far limits.
        </p>
      </section>

      <section id="dof-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is depth of field?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Depth of field (DoF) is the distance range — in front of and behind
          the focus plane — that still looks sharp enough for your viewing
          conditions. A shallow DoF isolates a subject against a soft
          background; a deep DoF keeps foreground and background acceptably
          sharp together.
        </p>
        <ShallowDeepDiagram />
      </section>

      <section id="dof-coc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the circle of confusion?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A perfect point in the scene focuses to a point on the sensor only at
          one conjugate. Elsewhere, the image of that point is a small blur
          disc. The circle of confusion (CoC) is the largest disc diameter you
          still treat as “sharp.” DoF formulas use that limit; smaller CoC
          values (stricter sharpness or smaller sensors) shrink calculated DoF.
        </p>
        <CocDiagram />
        <div className={calloutClass}>
          Full-frame tables often use ≈0.029–0.030 mm. This calculator applies
          conventional per-format CoC values and lets you override them.
        </div>
      </section>

      <section id="dof-how-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does depth of field work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Aperture</strong> — larger
            f-numbers deepen DoF; wider apertures shallow it.
          </li>
          <li>
            <strong className="text-accent">Focal length</strong> — longer
            lenses at the same distance usually shallow DoF.
          </li>
          <li>
            <strong className="text-accent">Subject distance</strong> — closer
            focus typically produces shallower DoF.
          </li>
          <li>
            <strong className="text-accent">Sensor / CoC</strong> — format and
            viewing assumptions change the CoC used in the math.
          </li>
        </ol>
        <RangeDiagram />
      </section>

      <section id="dof-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate depth of field?
        </h2>
        <p className="mt-3 text-muted-foreground">
          With focal length f, f-number N, CoC c, and subject distance s (same
          length unit throughout):
        </p>
        <div className={formulaClass}>
          H = f² / (N · c) + f
          <br />
          Dn = H · s / (H + s − f)
          <br />
          Df = H · s / (H − (s − f))
          <br />
          DoF = Df − Dn
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked example — full-frame CoC 0.029 mm, 50 mm, f/2.8, s = 2 m:{' '}
          H ≈ {EXAMPLES.H_m}, near ≈ {EXAMPLES.Dn_m}, far ≈ {EXAMPLES.Df_m},
          total ≈ {EXAMPLES.total_m}.
        </p>
        <p className="mt-3 text-muted-foreground">
          Front DoF = s − Dn; rear DoF = Df − s. When the far denominator is
          ≤ 0, Df and total DoF are treated as Infinity.
        </p>
      </section>

      <section id="dof-aperture" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Aperture and depth of field
        </h2>
        <p className="mt-3 text-muted-foreground">
          Opening the aperture (smaller f-number) shortens hyperfocal distance
          and shrinks the sharp zone — great for background separation. Stopping
          down deepens DoF but reduces light and can introduce diffraction soft
          ness at very small apertures.
        </p>
        <ApertureCompareDiagram />
      </section>

      <section id="dof-focal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Focal length and depth of field
        </h2>
        <p className="mt-3 text-muted-foreground">
          Wide-angle lenses at a given distance usually show deeper DoF;
          telephotos look shallower. If you change focal length but move to keep
          the same subject framing, DoF differences are smaller than a
          same-distance comparison suggests. Always state whether distance or
          framing is held constant.
        </p>
      </section>

      <section id="dof-distance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Subject distance and depth of field
        </h2>
        <p className="mt-3 text-muted-foreground">
          Macro and close portraits have very thin DoF. Landscapes focused
          farther away deepen the range — especially near hyperfocal. Moving
          closer while keeping the same aperture and focal length almost always
          shallows the calculated DoF.
        </p>
      </section>

      <section id="dof-hyperfocal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hyperfocal distance
        </h2>
        <p className="mt-3 text-muted-foreground">
          Focus at the hyperfocal distance to push the far limit to infinity and
          keep as much near ground sharp as the CoC allows. The near limit is
          then approximately H/2 when H is much larger than f. Landscape shooters
          combine a moderate aperture with hyperfocal focus to maximize
          near-to-far sharpness.
        </p>
        <div className={formulaClass}>H = f² / (N · c) + f</div>
      </section>

      <section id="dof-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the depth of field calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your camera sensor format (loads a default CoC).</li>
          <li>Override CoC if you use a custom sharpness standard.</li>
          <li>Enter lens focal length in millimeters.</li>
          <li>Enter or pick an aperture (f-number).</li>
          <li>Enter subject focusing distance and choose mm/cm/m/in/ft.</li>
          <li>Read near limit, far limit, total DoF, and hyperfocal distance.</li>
          <li>Check front/rear distribution and the side-view diagram.</li>
          <li>Change aperture or distance to see DoF deepen or shallow live.</li>
        </ol>
        <div className={calloutClass}>
          Tip: set subject distance equal to the displayed hyperfocal distance
          to verify Infinity far limit behavior.
        </div>
      </section>

      <section id="dof-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DOF_FAQS]} />
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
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
    </article>
  );
}
