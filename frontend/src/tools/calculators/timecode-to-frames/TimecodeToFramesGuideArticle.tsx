import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, FPS_TABLE, TF_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'frames-to-timecode-calculator',
    label: 'Frames to Timecode Calculator',
  },
  { slug: 'film-calculator', label: 'Film Calculator' },
  {
    slug: 'shutter-speed-calculator',
    label: 'Shutter Speed Calculator',
  },
  { slug: 'exposure-calculator', label: 'Exposure Calculator' },
  {
    slug: 'resolution-scale-calculator',
    label: 'Resolution Scale Calculator',
  },
] as const;

export function TimecodeToFramesGuideArticle() {
  const { demo, at24, at25, at30, at60 } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="tf-timecode" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a timecode?
        </h2>
        <p className="mt-3">
          Timecode labels an exact position on a video timeline. Editors write
          it as HH:MM:SS:FF — hours, minutes, seconds, and frames within that
          second. Example: 00:00:35:13 means 35 seconds and 13 frames at the
          project frame rate.
        </p>
        <div className={calloutClass}>
          Timecode identifies location; frame rate decides how many images
          those labels represent.
        </div>
      </section>

      <section id="tf-fps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a frame rate?
        </h2>
        <p className="mt-3">
          Frame rate is frames per second (fps) — how many images play each
          second. Cinema often uses 24; PAL uses 25; NTSC broadcast often uses
          29.97. Match the rate of your media, not a guess.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Frame rate</th>
                <th className="py-2 font-semibold">Typical usage</th>
              </tr>
            </thead>
            <tbody>
              {FPS_TABLE.map((row) => (
                <tr key={row.rate} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.rate}</td>
                  <td className="py-2">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tf-convert" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to convert from timecode to frames?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select the project frame rate.</li>
          <li>Enter hours, minutes, seconds, and frames.</li>
          <li>Confirm FF is valid (0 … FPS−1).</li>
          <li>Read the total frame count.</li>
        </ol>
        <div className={formulaClass}>
          T = (H×3600) + (M×60) + S
          <br />
          F = (T × FPS) + FF
        </div>
        <p className="mt-3">
          Example 00:00:35:13 at 24 fps:
        </p>
        <div className={formulaClass}>
          T = 35
          <br />
          F = (35 × 24) + 13 = 840 + 13 = {demo}
        </div>
      </section>

      <section id="tf-affect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How frame rate affects the result
        </h2>
        <p className="mt-3">
          The same 00:00:35:13 label yields different totals when FPS changes
          (NDF):
        </p>
        <div className={formulaClass}>
          24 fps → {at24} frames
          <br />
          25 fps → {at25} frames
          <br />
          30 fps → {at30} frames
          <br />
          60 fps → {at60} frames
        </div>
      </section>

      <section id="tf-numbering" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frame numbering explained
        </h2>
        <p className="mt-3">
          This calculator reports elapsed frames with a zero-based index:
          00:00:00:00 → frame 0. Some tools show one-based “frame 1” for the
          first image — always check your NLE’s convention before conforming.
        </p>
      </section>

      <section id="tf-df" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Drop-frame and non-drop-frame timecode
        </h2>
        <p className="mt-3">
          Fractional rates such as 29.97 (30000/1001) exist so NTSC color
          worked with sound. Drop-frame timecode skips certain <em>labels</em>{' '}
          so the displayed clock stays close to wall time — it does not delete
          video frames. Default mode here is non-drop-frame; DF is available
          for 29.97 / 59.94 when your project requires it.
        </p>
        <div className={calloutClass}>
          Never treat nominal 30 fps NDF as identical to 29.97 DF without
          checking the project timebase.
        </div>
      </section>

      <section id="tf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...TF_FAQS]} />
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
                className="text-primary underline-offset-2 hover:underline"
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
