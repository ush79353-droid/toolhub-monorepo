import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, TL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'image-file-size-calculator',
    label: 'Image File Size Calculator',
  },
  {
    slug: 'frames-to-timecode-calculator',
    label: 'Frames to Timecode Calculator',
  },
  {
    slug: 'timecode-to-frames-calculator',
    label: 'Timecode to Frames Calculator',
  },
  {
    slug: 'shutter-speed-calculator',
    label: 'Shutter Speed Calculator',
  },
  { slug: 'film-calculator', label: 'Film Calculator' },
] as const;

export function TimeLapseGuideArticle() {
  const { clipS, fps, recordingS, photos, interval, memoryMb, memoryGb } =
    EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="tl-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use time-lapse photography
        </h2>
        <p className="mt-3">
          Time-lapse photography captures stills at a fixed interval, then plays
          them back as video so slow events appear sped up — clouds, sunsets,
          construction, plant growth, traffic, or the night sky.
        </p>
        <p className="mt-3">
          Plan three things before you shoot: final clip length, playback FPS,
          and how long you will record. Photo count follows from clip × FPS.
          Capture interval is then recording time divided by that photo count.
          Check card capacity (and battery) against estimated memory.
        </p>
        <div className={calloutClass}>
          Interval choice depends on subject motion and the look you want —
          there is no universal “correct” seconds-between-shots rule.
        </div>
        <div className={formulaClass}>
          Photos P = ⌈clip_seconds × FPS⌉
          <br />
          Interval I = recording_seconds / P
          <br />
          Memory = P × image_size
        </div>
        <p className="mt-3 font-medium">Worked example</p>
        <div className={formulaClass}>
          Clip {clipS} s · Recording {recordingS} s · {fps} fps · 5 MB/photo
          <br />
          P = {clipS} × {fps} = {photos}
          <br />
          I = {recordingS} / {photos} = {interval} s
          <br />
          Memory = {photos} × 5 MB = {memoryMb.toFixed(0)} MB ≈{' '}
          {memoryGb.toFixed(2)} GB
        </div>
      </section>

      <section id="tl-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What can our time-lapse calculator do?
        </h2>
        <p className="mt-3">
          Enter clip length, total recording time, frames per second, and image
          size. The calculator derives capture interval, photograph count, and
          estimated memory (binary KB/MB/GB).
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Clip length</strong> — duration of the finished video.
            Longer clips need more photos at the same FPS.
          </li>
          <li>
            <strong>Total recording time</strong> — real-world capture window.
            Longer recording with a fixed photo count lengthens the interval.
          </li>
          <li>
            <strong>Frames per second</strong> — playback rate (12–60 presets or
            custom). Higher FPS increases photo count for the same clip.
          </li>
          <li>
            <strong>Image size</strong> — estimated bytes per still (JPEG vs RAW
            and resolution change this a lot).
          </li>
          <li>
            <strong>Capture interval</strong> — seconds between frames, I = R /
            P (photos span the full recording window).
          </li>
          <li>
            <strong>Number of photos &amp; memory</strong> — P = ⌈D × FPS⌉;
            memory = P × size.
          </li>
        </ul>
        <p className="mt-3">
          For per-frame payload math, see the{' '}
          <Link
            href="/tools/image-file-size-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Image File Size Calculator
          </Link>
          .
        </p>
      </section>

      <section id="tl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TL_FAQS]} />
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
