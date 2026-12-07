import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, VR_FAQS } from './content';
import { VocalRangeChart } from './VocalRangeChart';
import { DEFAULT_VOICE_TYPES } from './voice-types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const related = [
  { slug: 'note-frequency-calculator', label: 'Note Frequency Calculator' },
  { slug: 'music-interval-calculator', label: 'Music Interval Calculator' },
  { slug: 'music-scale-calculator', label: 'Music Scale Calculator' },
  {
    slug: 'music-transposition-calculator',
    label: 'Music Transposition Calculator',
  },
  { slug: 'harmonic-series-calculator', label: 'Harmonic Series Calculator' },
  { slug: 'semitone-calculator', label: 'Semitone Calculator' },
] as const;

export function VocalRangeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Vocal Range Calculator lets you mark your lowest and highest
          comfortable singing notes, measures the span in semitones, and
          compares that span with common voice classifications. Use it as a
          guided estimate — not a professional fach diagnosis.
        </p>
      </section>

      <section id="vr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is vocal range?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Vocal range is the pitch span between the lowest and highest notes you
          can produce. Singers often distinguish full extreme range from the
          smaller comfortable range used in repertoire. Octaves and semitones
          describe that span on the equal-temperament grid (C4 = MIDI{' '}
          {EXAMPLES.midiC4}, A4 = MIDI {EXAMPLES.midiA4}).
        </p>
      </section>

      <section id="vr-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the vocal range calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your lowest comfortable note and octave.</li>
          <li>Select your highest comfortable note and octave.</li>
          <li>Confirm the piano highlight matches both endpoints.</li>
          <li>Read the semitone span and interval label.</li>
          <li>Review the approximate voice-type match and chart overlay.</li>
          <li>
            Optionally adjust reference voice ranges — this never changes your
            selected notes.
          </li>
        </ol>
        <div className={calloutClass}>
          Example: C3–C5 is {EXAMPLES.c3c5Semitones} semitones (two octaves).
          Closest textbook overlap in this tool’s defaults: {EXAMPLES.c3c5Best}.
        </div>
      </section>

      <section id="vr-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Voice types and voice type identification
        </h2>
        <p className="mt-3 text-muted-foreground">
          Female categories commonly include soprano, mezzo-soprano, and
          contralto. Male categories include tenor, baritone, bass, and
          countertenor. Matching here uses overlap between your entire selected
          span and each reference range — never lowest or highest alone.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Voice type</th>
                <th className="px-3 py-2">Group</th>
                <th className="px-3 py-2">Typical chart span</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.voiceTable.map((v) => (
                <tr key={v.id} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{v.name}</td>
                  <td className="px-3 py-2 capitalize text-muted-foreground">
                    {v.group}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {v.lowLabel}–{v.highLabel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="vr-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find your vocal range: what is my vocal range?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Warm up gently.</li>
          <li>Slide or step downward to the lowest comfortable pitch.</li>
          <li>Return to mid-range, then explore upward carefully.</li>
          <li>Record both comfortable extremes (not strained outliers).</li>
          <li>Enter them here and compare with the chart.</li>
        </ol>
      </section>

      <section id="vr-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Vocal range chart</h2>
        <p className="mt-3 text-muted-foreground">
          Each colored bar is positioned by MIDI pitch on a C2–C6 axis. Your
          selected span appears as an outline overlay in the calculator panel;
          the same scale is shown below for the article.
        </p>
        <VocalRangeChart voices={DEFAULT_VOICE_TYPES} result={null} />
      </section>

      <section id="vr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...VR_FAQS]} />
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
