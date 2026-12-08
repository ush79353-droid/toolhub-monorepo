import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, VFS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'audio-file-size-calculator',
    label: 'Audio File Size Calculator',
  },
  {
    slug: 'image-file-size-calculator',
    label: 'Image File Size Calculator',
  },
  {
    slug: 'time-lapse-calculator',
    label: 'Time Lapse Calculator',
  },
  {
    slug: 'resolution-scale-calculator',
    label: 'Resolution Scale Calculator',
  },
  {
    slug: 'screen-size-calculator',
    label: 'Screen Size Calculator',
  },
  {
    slug: 'tv-size-calculator',
    label: 'TV Size Calculator',
  },
] as const;

export function VideoFileSizeByFormatGuideArticle() {
  const { oneMin1080Mb, withAudioMb, twoHour720Gb, frames1min30 } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="vfs-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate the video size
        </h2>
        <p className="mt-3">
          Video size depends on resolution, frame rate, duration, codec
          efficiency, bitrate, and audio. A clip is a sequence of frames; for
          compressed video, bitrate-based sizing is usually more reliable than
          assuming a fixed frame payload.
        </p>
        <div className={formulaClass}>
          N = FPS × Duration
          <br />
          FileSize ≈ N × average_compressed_frame_size
          <br />
          FileSize(bytes) = (VideoBitrate + AudioBitrate) × Duration / 8
        </div>
        <p className="mt-3">
          Example: 30 fps × 60 s = {frames1min30.toLocaleString('en-US')}{' '}
          frames. At 8 Mbps for 60 s ≈ {oneMin1080Mb.toFixed(0)} MB (decimal).
        </p>
        <div className={calloutClass}>
          H.264 is a <em>codec</em>; MP4/MOV/MKV are <em>containers</em>. This
          calculator estimates from codec/resolution profiles, not from the
          container name alone.
        </div>
        <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4">
          <svg
            viewBox="0 0 360 120"
            className="h-auto w-full text-accent"
            role="img"
            aria-label="Film strip of sequential video frames over time"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={20 + i * 68}
                y={28}
                width={56}
                height={56}
                rx="4"
                className="fill-primary/15 stroke-primary"
                strokeWidth="2"
              />
            ))}
            <text x="20" y="20" className="fill-current text-[11px]">
              Frames over time → bitrate accumulates storage
            </text>
          </svg>
        </figure>
      </section>

      <section id="vfs-mib" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the difference between MB and MiB?
        </h2>
        <p className="mt-3">
          Decimal units (SI): 1 KB = 10³ B, 1 MB = 10⁶ B, 1 GB = 10⁹ B. Binary
          units (IEC): 1 KiB = 2¹⁰ B, 1 MiB = 2²⁰ B, 1 GiB = 2³⁰ B.
        </p>
        <div className={formulaClass}>
          60,000,000 B = 60 MB = 60,000,000 / 1,048,576 ≈ 57.22 MiB
        </div>
        <p className="mt-3">
          Disks and OS dialogs often disagree on labels — compare both when
          planning transfers.
        </p>
      </section>

      <section id="vfs-accurate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Is this video space calculator accurate?
        </h2>
        <p className="mt-3">
          It is a <strong>planning estimate</strong>. Real size moves with VBR
          vs CBR, scene motion, encoder preset, audio layout, and mux overhead.
          Complex action may need more bits than a static interview at the same
          “profile.”
        </p>
        <p className="mt-3">
          Two-hour example at 5 Mbps: ≈ {twoHour720Gb.toFixed(1)} GB. One-minute
          8 Mbps + 320 kbps audio: ≈ {withAudioMb.toFixed(1)} MB.
        </p>
      </section>

      <section id="vfs-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...VFS_FAQS]} />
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
