import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, EX_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'depth-of-field-calculator', label: 'Depth of Field Calculator' },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  {
    slug: 'blink-free-photo-calculator',
    label: 'Blink-free Photo Calculator',
  },
] as const;

export function ExposureGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Exposure Calculator turns aperture, shutter speed, and ISO into
          EV₁₀₀ and ISO-adjusted exposure value, then shows stop contributions
          versus a clear reference (f/5.6 · 1/125 s · ISO 100). Optional ND
          optical density and exposure compensation feed into the net stop
          change so you can compare equivalent triangle settings.
        </p>
      </section>

      <section id="ex-what-ev" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the exposure value?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Exposure value (EV) is a compact number for the combination of lens
          opening and shutter duration. EV₁₀₀ ignores ISO; the ISO-adjusted EV
          shifts that number so higher ISO maps to a lower EV for the same
          recorded brightness target. Higher EV₁₀₀ means less light admitted
          (smaller aperture and/or faster shutter).
        </p>
        <div className={formulaClass}>
          EV₁₀₀ = log₂(N² / t)
          <br />
          EV = EV₁₀₀ − log₂(ISO / 100)
        </div>
      </section>

      <section id="ex-factors" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Factors that affect the exposure value
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Aperture opening</strong> — the
          f-number sets relative aperture. Wider openings (small N) admit more
          light and shallow depth of field; stopped-down openings deepen DoF
          and darken the exposure.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Shutter speed</strong> — exposure
          time controls motion blur versus freeze, and scales light linearly
          with duration.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">ISO sensitivity</strong> — increases
          recorded brightness (and typically noise) without adding photons at
          the lens. Treat ISO as a brightness gain, not “more light in.”
        </p>
      </section>

      <section id="ex-aperture" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Aperture and exposure
        </h2>
        <p className="mt-3 text-muted-foreground">
          Full-stop f-numbers follow a √2 sequence. Moving from f/4 to f/5.6 is
          about one stop less light (S_N = 2·log₂(N₂/N₁)).
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Aperture</th>
                <th className="px-3 py-2 font-semibold">Relative light</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/1.4</td>
                <td className="px-3 py-2">≈ 4 stops more than f/5.6</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/2</td>
                <td className="px-3 py-2">≈ 3 stops more than f/5.6</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/2.8</td>
                <td className="px-3 py-2">≈ 2 stops more than f/5.6</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/4</td>
                <td className="px-3 py-2">≈ 1 stop more than f/5.6</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/5.6</td>
                <td className="px-3 py-2">Reference</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/8</td>
                <td className="px-3 py-2">≈ 1 stop less</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/11</td>
                <td className="px-3 py-2">≈ 2 stops less</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">f/16</td>
                <td className="px-3 py-2">≈ 3 stops less</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ex-shutter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Shutter speed and exposure
        </h2>
        <p className="mt-3 text-muted-foreground">
          Doubling exposure time adds one stop of light. Halving it removes one
          stop. Fast speeds freeze action; long exposures blur motion and can
          need a tripod.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Shutter</th>
                <th className="px-3 py-2 font-semibold">Vs 1/125 s</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">1/500 s</td>
                <td className="px-3 py-2">≈ −2 stops</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">1/250 s</td>
                <td className="px-3 py-2">≈ −1 stop</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">1/125 s</td>
                <td className="px-3 py-2">Reference</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">1/60 s</td>
                <td className="px-3 py-2">≈ +1 stop</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">1/30 s</td>
                <td className="px-3 py-2">≈ +2 stops</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ex-iso" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          ISO sensitivity and exposure
        </h2>
        <p className="mt-3 text-muted-foreground">
          Doubling ISO adds one stop of recorded brightness. Low ISO favors
          cleaner files; high ISO helps in dim light at the cost of noise and
          often dynamic range.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">ISO</th>
                <th className="px-3 py-2 font-semibold">Vs ISO 100</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">100</td>
                <td className="px-3 py-2">0 stops</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">200</td>
                <td className="px-3 py-2">+1 stop</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">400</td>
                <td className="px-3 py-2">+2 stops</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">800</td>
                <td className="px-3 py-2">+3 stops</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ex-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the exposure value?
        </h2>
        <div className={formulaClass}>
          EV₁₀₀ = log₂(N² / t)
          <br />
          EV = EV₁₀₀ − log₂(ISO / 100)
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: N = 4, t = 1/125 → N²/t = 16 × 125 = 2000 → EV₁₀₀ =
          log₂(2000) ≈ {EXAMPLES.log2_2000}. At ISO 200, EV ≈{' '}
          {EXAMPLES.sampleEv200}.
        </p>
      </section>

      <section id="ex-stops" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Exposure stops</h2>
        <p className="mt-3 text-muted-foreground">
          One stop doubles or halves light (or equivalent brightness). Combine
          stops with ΔEV = S_t − S_N + S_ISO, then add compensation and ND:
          S_ND = −OD · log₂(10).
        </p>
        <div className={calloutClass}>
          Closing one full aperture stop and doubling shutter time (or ISO)
          keeps roughly the same exposure — that is an equivalent exposure
          swap on the triangle.
        </div>
      </section>

      <section id="ex-comp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Exposure compensation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Positive compensation brightens relative to the meter; negative
          darkens. In manual mode you change N, t, or ISO directly; in auto
          modes ±EV shifts the camera’s chosen combination.
        </p>
      </section>

      <section id="ex-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the exposure calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open Aperture settings and choose an f-number (optional focal length).</li>
          <li>Set shutter time (presets or custom, including 1/125 style).</li>
          <li>Choose ISO; optionally enter ND optical density.</li>
          <li>Set exposure compensation if you want a bias in stops.</li>
          <li>Read EV₁₀₀, ISO-adjusted EV, and each stop contribution.</li>
          <li>Use the net adjustment badge vs the f/5.6 · 1/125 · ISO 100 reference.</li>
          <li>Try equivalent swaps suggested in the results hint.</li>
        </ol>
      </section>

      <section id="ex-sample" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sample exposure calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Aperture f/4, shutter 1/125 s, ISO 100:
        </p>
        <div className={formulaClass}>
          EV₁₀₀ = log₂(4² / (1/125)) = log₂(2000) ≈ {EXAMPLES.sampleEv100}
        </div>
        <p className="mt-3 text-muted-foreground">
          At ISO 100 the ISO term is zero, so EV = EV₁₀₀ ≈ {EXAMPLES.sampleEv100}.
          Raising ISO to 200 subtracts one stop → EV ≈ {EXAMPLES.sampleEv200}.
        </p>
      </section>

      <section id="ex-tips" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Photography tips</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Watch the histogram — EV math does not replace scene judgment.</li>
          <li>Prefer lower ISO when light allows; open aperture or slow shutter first.</li>
          <li>ND filters buy longer shutter times in bright light for motion blur.</li>
        </ul>
      </section>

      <section id="ex-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...EX_FAQS]} />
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
