import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, FRAME_COMPARE, TC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'film-calculator', label: 'Film Calculator' },
  { slug: 'exposure-calculator', label: 'Exposure Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
] as const;

export function FramesToTimecodeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Frames to Timecode Calculator converts whole frame counts into
          HH:MM:SS:FF labels and elapsed duration for integer and fractional
          frame rates, with optional drop-frame numbering for 29.97 / 59.94 and
          reverse timecode → frames conversion.
        </p>
      </section>

      <section id="tc-frame" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a video frame?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A video frame is one still image in a sequence. Frames per second
          (fps) sets how many images play each second — 24 for cinema, 25 for
          many PAL workflows, 30/29.97 and 60/59.94 for NTSC-related delivery,
          and higher rates for slow motion.
        </p>
        <div className={calloutClass}>
          Pair this tool with framing helpers like the{' '}
          <Link
            href="/tools/aspect-ratio-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Aspect Ratio Calculator
          </Link>{' '}
          when planning deliverables.
        </div>
      </section>

      <section id="tc-timecode" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a timecode?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Timecode labels positions as HH:MM:SS:FF — hours, minutes, seconds,
          and frames. Example{' '}
          <span className="font-mono text-accent">00:04:15:13</span> means four
          minutes, fifteen seconds, and thirteen frames under the chosen rate
          and DF/NDF mode. Editors, mixers, and broadcast systems use it for
          sync and logging.
        </p>
      </section>

      <section id="tc-convert" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert frames to timecode
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the total frame count (whole number).</li>
          <li>Select fps (rational presets for 23.976 / 29.97 / 59.94).</li>
          <li>Choose NDF or DF when the rate supports drop-frame.</li>
          <li>Duration uses t = N / F with the exact rate.</li>
          <li>Labels use the nominal integer rate (and DF skips if enabled).</li>
          <li>Read HH:MM:SS:FF plus hours / minutes / seconds totals.</li>
        </ol>
        <div className={formulaClass}>
          t = N / F
          <br />
          NDF: FF = N mod R_nominal
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: 1000 frames @ 24 fps → {EXAMPLES.tc24}.
        </p>
      </section>

      <section id="tc-df" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Drop-frame vs non-drop-frame
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Feature</th>
                <th className="px-3 py-2 font-semibold">Drop-frame</th>
                <th className="px-3 py-2 font-semibold">Non-drop-frame</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">Frame removal</td>
                <td className="px-3 py-2">No</td>
                <td className="px-3 py-2">No</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Labels skipped</td>
                <td className="px-3 py-2">Yes (29.97 / 59.94)</td>
                <td className="px-3 py-2">No</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Wall-clock alignment</td>
                <td className="px-3 py-2">Better for fractional NTSC rates</td>
                <td className="px-3 py-2">Can drift vs clock</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Common use</td>
                <td className="px-3 py-2">Broadcast timing</td>
                <td className="px-3 py-2">Film / many NLE projects</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          At 29.97 DF, labels 00 and 01 are skipped at the start of every minute
          except every tenth minute. At 59.94 DF, four labels are skipped on the
          same schedule.
        </p>
      </section>

      <section id="tc-rate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How frame rate affects timecode
        </h2>
        <p className="mt-3 text-muted-foreground">
          The same frame count spans different durations at different rates.
          29.97 is exactly 30000/1001 — not 30 — so duration math must use the
          rational rate even when labels count on a nominal 30 DF/NDF clock.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">1000 frames @</th>
                <th className="px-3 py-2 font-semibold">Duration (s)</th>
                <th className="px-3 py-2 font-semibold">NDF timecode</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {FRAME_COMPARE.map((row) => (
                <tr key={row.fps} className="border-t border-border">
                  <td className="px-3 py-2">{row.fps} fps</td>
                  <td className="px-3 py-2 tabular-nums">{row.duration}</td>
                  <td className="px-3 py-2 font-mono">{row.timecode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tc-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Frames → Timecode or Timecode → Frames.</li>
          <li>Enter frames or HH:MM:SS:FF fields.</li>
          <li>Select fps (or custom) and DF/NDF when applicable.</li>
          <li>Read the primary timecode and duration breakdown.</li>
          <li>Use excess frames for the FF field within the current second.</li>
        </ol>
        <div className={calloutClass}>
          Practical check: 1000 frames @ 24 fps NDF → {EXAMPLES.tc24}.
        </div>
      </section>

      <section id="tc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TC_FAQS]} />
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
