import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, FILM_FAQS, FORMAT_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'exposure-calculator', label: 'Exposure Calculator' },
  { slug: 'depth-of-field-calculator', label: 'Depth of Field Calculator' },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
] as const;

export function FilmGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Film Calculator converts between runtime, frame count, and film
          length for common gauges and perforation systems, then estimates how
          many 400 ft and 1000 ft rolls you need (ceilinged). Cinematographers
          and production managers use it to plan stock for a given FPS and
          format.
        </p>
      </section>

      <section id="film-length-runtime" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How are film length and run-time related?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Film length, frames per foot (FPF), frame rate (FPS), and runtime are
          linked through the total frame count.
        </p>
        <div className={formulaClass}>
          Film length (ft) = (FPS × Runtime_s) / FPF
          <br />
          Frames = Film length_ft × FPF
          <br />
          Runtime_s = Frames / FPS
        </div>
        <p className="mt-3 text-muted-foreground">
          Example — 35mm 4-perf (16 frames/ft), 24 fps, 1000 ft: frames ={' '}
          {EXAMPLES.frames1000.toLocaleString()}; runtime ≈{' '}
          {EXAMPLES.runtime1000Sec} s → {EXAMPLES.runtime1000}.
        </p>
      </section>

      <section id="film-meters" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Film calculations in meters
        </h2>
        <div className={formulaClass}>
          1 ft = 0.3048 m
          <br />
          1 m ≈ 3.280839895 ft
          <br />
          Frames per meter = FPF × (1 / 0.3048)
        </div>
        <p className="mt-3 text-muted-foreground">
          1000 ft = {EXAMPLES.meters1000} m. For 35mm 4-perf, frames/m ≈{' '}
          {FORMAT_TABLE.find((r) => r.label.includes('4-perf'))?.fpm}.
        </p>
      </section>

      <section id="film-formats" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Film formats, frames per foot and frame rate
        </h2>
        <p className="mt-3 text-muted-foreground">
          Gauge and perforation pitch change how many frames fit in one foot.
          2-perf, 3-perf, and 4-perf describe how many sprocket holes the camera
          advances per frame on 35mm — fewer perfs per frame means more frames
          per foot and slower stock consumption for the same frame count.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Film format</th>
                <th className="px-3 py-2 font-semibold">Frames / ft</th>
                <th className="px-3 py-2 font-semibold">Frames / m</th>
                <th className="px-3 py-2 font-semibold">Typical use</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {FORMAT_TABLE.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2">{row.label}</td>
                  <td className="px-3 py-2 tabular-nums">{row.fpf}</td>
                  <td className="px-3 py-2 tabular-nums">{row.fpm}</td>
                  <td className="px-3 py-2">{row.typicalUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Values are standard production approximations. Confirm specialist
          camera transports before locking a budget.
        </div>
      </section>

      <section id="film-fps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Standard film frame rates
        </h2>
        <p className="mt-3 text-muted-foreground">
          24 fps remains the cinema default; 23.976 / 29.97 / 59.94 appear in
          NTSC-related workflows; 25 / 50 in PAL regions; higher rates (48–60+)
          support slow-motion look when played back slower. Raising FPS for the
          same runtime increases frames and therefore feet of film.
        </p>
      </section>

      <section id="film-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this film calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the film format (sets frames per foot).</li>
          <li>Enter or pick the frame rate.</li>
          <li>Choose a mode: runtime → length, length → runtime, or frames.</li>
          <li>Enter the known quantity (H:M:S, feet/meters, or frames).</li>
          <li>Review length in ft and m, total frames, and runtime.</li>
          <li>Check ceilinged 1000 ft and 400 ft roll counts and leftovers.</li>
        </ol>
      </section>

      <section id="film-roll-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Film roll capacity example
        </h2>
        <p className="mt-3 text-muted-foreground">
          35mm 4-perf, 24 fps, 1000 ft → {EXAMPLES.frames1000.toLocaleString()}{' '}
          frames → {EXAMPLES.runtime1000}. A 400 ft roll →{' '}
          {EXAMPLES.frames400.toLocaleString()} frames → {EXAMPLES.runtime400}.
        </p>
        <p className="mt-3 text-muted-foreground">
          One hour at the same settings needs{' '}
          {EXAMPLES.hourFrames.toLocaleString()} frames ≈{' '}
          {EXAMPLES.hourFeet.toLocaleString()} ft → ⌈5400/1000⌉ = 6× 1000 ft
          rolls or ⌈5400/400⌉ = 14× 400 ft rolls. Budget extra for tests,
          loads, and waste.
        </p>
      </section>

      <section id="film-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...FILM_FAQS]} />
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
