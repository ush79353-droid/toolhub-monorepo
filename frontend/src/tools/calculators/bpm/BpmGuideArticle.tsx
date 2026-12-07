import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  beatDurationMs,
  formatMs,
  formatSeconds,
  noteDurationSeconds,
  trimNum,
} from './calculation';
import {
  BAR_EXAMPLES_120_QUARTER,
  BPM_FAQS,
  MANUAL_COUNT_EXAMPLE,
  noteExampleTable,
  tempoReferenceRows,
} from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent';

const notes120 = noteExampleTable(120);
const tempoRows = tempoReferenceRows();

export function BpmGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Beats per minute (BPM) is the everyday language of musical tempo.
          This calculator estimates BPM by tapping or counting, then converts
          that tempo into beat length, bar length, and note durations for the
          time signature and beat unit you choose.
        </p>
        <div className={calloutClass}>
          At 120 quarter-note BPM, one beat is {formatMs(beatDurationMs(120))}
          ; a 4/4 bar is{' '}
          {formatSeconds(BAR_EXAMPLES_120_QUARTER[0]!.seconds)}.
        </div>
      </section>

      <section id="bpm-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does BPM mean in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          BPM stands for beats per minute: how many times the chosen beat
          pulse occurs in sixty seconds. A beat is the steady pulse you nod
          or tap to—the scaffolding for rhythm, groove, and synchronization.
        </p>
        <p className="mt-3 text-muted-foreground">
          Slow tempos feel spacious; fast tempos feel urgent. Musicians use
          BPM for rehearsal marks and click tracks; DJs match BPM (or simple
          ratios) to blend tracks; producers lock MIDI, samples, and
          automation to a project tempo.
        </p>
        <div className={tipClass}>
          Compare pulses: 60 BPM ≈ one beat per second; 120 BPM ≈ two beats
          per second; 180 BPM ≈ three beats per second—when each count is the
          same beat unit.
        </div>
      </section>

      <section id="bpm-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the BPM calculator? Find BPM
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 1: Tap tempo
        </h3>
        <p className="mt-2 text-muted-foreground">
          Play a song and tap the large pad in time with the beat. The tool
          records timestamps, averages recent valid intervals, and converts
          the average into BPM. Accidental double-taps that are too close
          together are ignored. Reset clears the tap history. No microphone
          permission is required.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 2: Count beats over a known time
        </h3>
        <div className={formulaClass}>
          BPM = (Number of Beats ÷ Time in Seconds) × 60
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: {MANUAL_COUNT_EXAMPLE.beats} beats in{' '}
          {MANUAL_COUNT_EXAMPLE.seconds} seconds →{' '}
          {trimNum(MANUAL_COUNT_EXAMPLE.bpm, 2)} BPM. Longer counting windows
          usually improve accuracy because small timing errors average out.
        </p>
      </section>

      <section id="bpm-ms" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          BPM to ms calculator: How to calculate BPM?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Once you know BPM for a beat unit, the duration of one beat is the
          reciprocal of that rate:
        </p>
        <div className={formulaClass}>
          Beat duration (s) = 60 ÷ BPM
          <br />
          Beat duration (ms) = 60,000 ÷ BPM
          <br />
          BPM = 60,000 ÷ Beat duration (ms)
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">BPM</th>
                <th className="px-3 py-2 font-semibold">ms / beat</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[60, 90, 120, 140, 180].map((bpm) => (
                <tr key={bpm} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{bpm}</td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {formatMs(beatDurationMs(bpm))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="bpm-notes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Note duration in the beats per minute calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Written note values relate by powers of two (and dots add half the
          undotted value). When BPM counts quarter notes, standard durations
          are:
        </p>
        <div className={formulaClass}>
          Quarter = 60 ÷ BPM · Whole = 240 ÷ BPM · Half = 120 ÷ BPM
          <br />
          Eighth = 30 ÷ BPM · Sixteenth = 15 ÷ BPM · 32nd = 7.5 ÷ BPM
        </div>
        <p className="mt-3 text-muted-foreground">
          Example at 120 quarter-note BPM:
        </p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Note</th>
                <th className="px-3 py-2 font-semibold">Seconds</th>
                <th className="px-3 py-2 font-semibold">Milliseconds</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {notes120.map((row) => (
                <tr key={row.id} className="border-b border-border">
                  <td className="px-3 py-2 capitalize text-accent">
                    {row.id.replace('-', ' ')}
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">{row.secLabel}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.msLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={tipClass}>
          If your BPM counts eighth notes or dotted quarters instead, the
          calculator scales every written note from that beat unit so bar and
          note math stay consistent.
        </div>
        <p className="mt-3 text-muted-foreground">
          Whole note at 120 quarter BPM:{' '}
          {formatSeconds(noteDurationSeconds(120, 'whole', 'quarter'))}.
        </p>
      </section>

      <section id="bpm-time-sig" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do time signatures work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A time signature N/D means each bar contains N note values of 1/D
          of a whole note. The numerator is beats (or pulse groups) per bar;
          the denominator names the written note that fills one of those
          units (4 = quarter, 8 = eighth).
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>2/4 and 3/4 — simple duple / triple with quarter-note beats.</li>
          <li>4/4 — common time; four quarter notes per bar.</li>
          <li>
            6/8, 9/8, 12/8 — compound meters often felt in dotted-quarter
            groups while the written unit is the eighth.
          </li>
        </ul>
        <div className={formulaClass}>
          Bar duration (s) = (N ÷ D ÷ beatUnitFraction) × (60 ÷ BPM)
        </div>
        <p className="mt-3 text-muted-foreground">
          With quarter-note BPM at 120:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          {BAR_EXAMPLES_120_QUARTER.map((row) => (
            <li key={row.sig}>
              {row.sig} → {formatSeconds(row.seconds)}
            </li>
          ))}
        </ul>
        <div className={calloutClass}>
          Beat unit vs conducting pulse: in 6/8 you may count six eighths or
          feel two dotted quarters. Choose the beat unit that matches how
          your BPM is defined.
        </div>
      </section>

      <section id="bpm-tempo-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Tempo reference table
        </h2>
        <p className="mt-3 text-muted-foreground">
          Approximate Italian tempo labels for quarter-note BPM. Boundaries
          vary by source and style.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">BPM</th>
                <th className="px-3 py-2 font-semibold">ms / quarter</th>
                <th className="px-3 py-2 font-semibold">s / quarter</th>
                <th className="px-3 py-2 font-semibold">Approx. tempo</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {tempoRows.map((row) => (
                <tr key={row.bpm} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.bpm}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.msLabel}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.secLabel}</td>
                  <td className="px-3 py-2">{row.tempo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/audio-file-size-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Audio File Size Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/streaming-bitrate-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Streaming Bitrate Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/music-interval-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Interval Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/music-scale-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Scale Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/chord-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Calculator
          </Link>
        </div>
      </section>

      <section id="bpm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...BPM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
