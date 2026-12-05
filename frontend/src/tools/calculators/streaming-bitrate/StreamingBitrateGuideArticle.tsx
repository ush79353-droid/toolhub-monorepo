import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  buildBitrateReferenceTable,
  calculateNetworkOverhead,
  calculateRecommendedUploadSpeed,
  calculateRequiredUploadSpeed,
  calculateTotalBitrate,
  convertKbpsToMbps,
  formatBitrateKbps,
} from './calculation';
import { SB_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td =
  'border-b border-border/70 px-3 py-2 text-sm tabular-nums text-muted-foreground';

const refTable = buildBitrateReferenceTable();

const exVideo = 3500;
const exAudio = 160;
const exTotal = calculateTotalBitrate(exVideo, exAudio);
const exOverhead = calculateNetworkOverhead(exTotal, 10);
const exRequired = calculateRequiredUploadSpeed(exTotal, exOverhead);
const exRecommended = calculateRecommendedUploadSpeed(exRequired, 1.5);

export function StreamingBitrateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Live streaming sends a continuous audio and video bitstream to a
          platform. Your encoder&apos;s bitrate must fit inside your upload
          capacity—with room for overhead and network fluctuation. This
          calculator totals video + audio bitrate, applies overhead and a
          safety factor, then compares the result to your measured upload
          speed.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-delay-product-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Delay Product Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/download-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Download Time Calculator
          </Link>
          .
        </div>
      </section>

      <section id="sb-twitch" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is bitrate on Twitch?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Bitrate is the number of bits your encoder produces each second
          (usually Kbps or Mbps). Higher bitrate can retain more detail after
          compression, but it also consumes more upload bandwidth. Twitch and
          other platforms publish recommended ranges and soft maximums that can
          change—always confirm on official docs. Stable upload matters as much
          as peak bitrate: dropped packets look worse than a slightly lower
          constant bitrate.
        </p>
      </section>

      <section id="sb-resolution" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Bitrate and resolution
        </h2>
        <p className="mt-3 text-muted-foreground">
          More pixels generally need more bitrate. A 360p or 480p stream can look
          acceptable at a few Mbps; 720p and 1080p typically need several Mbps;
          1440p and 4K need substantially more. Frame rate multiplies the work:
          60 FPS usually needs more bitrate than 30 FPS at the same resolution.
          Codec efficiency (H.264, HEVC, AV1) also changes how much quality you
          get per megabit.
        </p>
      </section>

      <section id="sb-bpp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Bits per pixel</h2>
        <p className="mt-3 text-muted-foreground">
          Bits per pixel (bpp) is a rough quality estimate: how many bits are
          available for each pixel in each frame.
        </p>
        <div className={formulaBox}>
          <p>
            bpp ≈ (video bitrate in bits/s) ÷ (width × height × frame rate)
          </p>
          <p>
            With Kbps: bpp ≈ (videoKbps × 1000) ÷ (W × H × FPS)
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Higher bpp often correlates with cleaner motion, but it is not a
          guarantee—scene complexity and codec matter. Treat bpp as an
          educational metric, not a hard quality score.
        </p>
      </section>

      <section id="sb-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Bitrate formula used within the streaming bitrate calculator
        </h2>
        <div className={formulaBox}>
          <p>Total bitrate = Video bitrate + Audio bitrate</p>
          <p>Network overhead = Total bitrate × Overhead% / 100</p>
          <p>Required upload = Total bitrate + Network overhead</p>
          <p>Recommended upload = Required upload × Safety factor</p>
          <p>Default overhead 10% · Default safety factor 1.5</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Internally everything is converted to Kbps (1 Mbps = 1,000 Kbps).
          Display may show Mbps for readability. Video bitrate is not the same
          as internet upload speed—upload must cover the total stream plus
          overhead.
        </p>
      </section>

      <section id="sb-upload" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Upload speed for streaming live content
        </h2>
        <p className="mt-3 text-muted-foreground">
          Upload bandwidth is the capacity of your connection to send data.
          Required upload is the minimum calculated from your encode settings.
          Recommended upload adds a safety margin for spikes, Wi-Fi
          interference, and congestion. A single speed-test result can differ
          from sustained streaming performance—prefer wired Ethernet when
          possible, and leave headroom.
        </p>
      </section>

      <section id="sb-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What bitrate should I stream at?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Start from resolution and FPS recommendations, then clamp to platform
          limits and your upload capacity. Content complexity (fast games,
          high-motion sports) usually needs more bitrate than static talking
          heads. Prefer a stable bitrate you can sustain over a peak you cannot.
          Platform caps and features change—treat built-in tips as configurable
          planning defaults, not universal requirements.
        </p>
      </section>

      <section id="sb-platforms" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Live streaming on platforms
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Twitch</strong> — Popular for live
            gaming; soft bitrate caps and recommended settings are published and
            updated by Twitch.
          </li>
          <li>
            <strong className="text-accent">YouTube Live</strong> — Often allows
            higher bitrates and resolutions (including 4K where eligible); check
            current Live encoder settings.
          </li>
          <li>
            <strong className="text-accent">Facebook Live</strong> — Supports
            common HD presets; verify current recommended bitrates in Meta docs.
          </li>
          <li>
            <strong className="text-accent">TikTok Live</strong> — Mobile-first
            delivery; follow TikTok&apos;s current live streaming guidelines.
          </li>
          <li>
            <strong className="text-accent">Kick</strong> — Confirm Kick&apos;s
            latest encoder recommendations before locking bitrate.
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Soft reference caps in the calculator are illustrative only. Always
          verify against the platform&apos;s official documentation.
        </p>
      </section>

      <section id="sb-720" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Bitrate for a 720p stream example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Resolution 720p · 30 FPS · Video 3,500 Kbps · Audio 160 Kbps ·
          Overhead 10% · Safety 1.5
        </p>
        <div className={formulaBox}>
          <p>
            Total = {exVideo} + {exAudio} = {exTotal} Kbps
          </p>
          <p>
            Overhead = {exTotal} × 10% = {exOverhead} Kbps
          </p>
          <p>
            Required = {exTotal} + {exOverhead} = {exRequired} Kbps (
            {convertKbpsToMbps(exRequired)} Mbps)
          </p>
          <p>
            Recommended = {exRequired} × 1.5 = {exRecommended} Kbps (
            {convertKbpsToMbps(exRecommended)} Mbps)
          </p>
        </div>
      </section>

      <section id="sb-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Bitrate recommendation table
        </h2>
        <p className="mt-3 text-muted-foreground">
          Illustrative defaults (160 Kbps audio, 10% overhead, 1.5× safety). Not
          universal requirements.
        </p>
        <div className={tableWrap}>
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>Resolution</th>
                <th className={th}>FPS</th>
                <th className={th}>Video bitrate</th>
                <th className={th}>Audio</th>
                <th className={th}>Req. upload</th>
                <th className={th}>Rec. upload</th>
              </tr>
            </thead>
            <tbody>
              {refTable.map((row) => (
                <tr key={`${row.resolution}-${row.frameRate}`}>
                  <td className={td}>{row.resolution}</td>
                  <td className={td}>{row.frameRate}</td>
                  <td className={td}>{formatBitrateKbps(row.videoKbps)}</td>
                  <td className={td}>{formatBitrateKbps(row.audioKbps)}</td>
                  <td className={td}>
                    {Number(row.requiredUploadMbps.toPrecision(4))} Mbps
                  </td>
                  <td className={td}>
                    {Number(row.recommendedUploadMbps.toPrecision(4))} Mbps
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sb-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this streaming bitrate calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a streaming platform (or Custom).</li>
          <li>Choose resolution and frame rate (recommendations seed video bitrate).</li>
          <li>Adjust video and audio bitrates as needed (Kbps or Mbps).</li>
          <li>Enter your measured upload speed and network overhead %.</li>
          <li>Review total bitrate, required/recommended upload, and suitability.</li>
          <li>Copy or share results; reload or clear to reset.</li>
        </ol>
      </section>

      <section id="sb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
