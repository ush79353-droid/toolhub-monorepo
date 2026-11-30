import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DATA_USAGE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function DataUsageGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Data Usage Calculator – Estimate Internet Consumption & Plan Cost
      </h2>
      <p className={p}>
        Estimate monthly internet use from streaming, gaming, social apps,
        calls, downloads, and more. Rates are editable illustrations—not
        guarantees from any platform.
      </p>

      <h2 id="what" className={h2}>
        What Is Data Usage?
      </h2>
      <p className={p}>
        The volume of bytes transferred over a network for apps, streams, and
        downloads.
      </p>

      <h2 id="measured" className={h2}>
        How Is Internet Data Measured?
      </h2>
      <p className={p}>
        ISPs usually quote decimal GB (1000-based). Operating systems sometimes
        show binary GiB (1024-based)—this tool labels both.
      </p>

      <h2 id="kb-mb" className={h2}>
        KB vs. MB vs. GB vs. TB
      </h2>
      <p className={p}>
        Decimal: 1000 B = 1 KB, 1000 KB = 1 MB, 1000 MB = 1 GB, 1000 GB = 1 TB.
      </p>

      <h2 id="gib" className={h2}>
        GB vs. GiB
      </h2>
      <p className={p}>
        1 GiB = 1024³ bytes ≈ 1.074 GB. Plan math here defaults to decimal GB.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Data Usage
      </h2>
      <p className={p}>
        For timed activities: D = R × H × N. Add one-off downloads and updates,
        then sum categories.
      </p>

      <h2 id="video" className={h2}>
        How Much Data Does Video Streaming Use?
      </h2>
      <p className={p}>
        Roughly proportional to bitrate. Example: 3 GB/h × 2 h/day × 30 days =
        180 GB/month.
      </p>

      <h2 id="netflix" className={h2}>
        Netflix Data Usage
      </h2>
      <p className={p}>
        Quality settings control bitrate. Use the video quality presets or enter
        a custom GB/hour—figures here are not official Netflix rates.
      </p>

      <h2 id="youtube" className={h2}>
        YouTube Data Usage
      </h2>
      <p className={p}>
        Resolution and codec (AV1/VP9/H.264) change consumption. Prefer measured
        rates when available.
      </p>

      <h2 id="res" className={h2}>
        720p vs. 1080p vs. 4K Usage
      </h2>
      <p className={p}>
        Illustrative defaults: ~1.5 / 3 / 7 GB per hour. Real streams vary.
      </p>

      <h2 id="music" className={h2}>
        How Much Data Does Music Streaming Use?
      </h2>
      <p className={p}>
        Far less than video. Example: 0.07 GB/h × 3 h × 30 ≈ 6.3 GB/month.
      </p>

      <h2 id="gaming" className={h2}>
        How Much Data Does Online Gaming Use?
      </h2>
      <p className={p}>
        Multiplayer packets are often modest; patches are not. Example: 0.15
        GB/h × 4 h × 30 = 18 GB plus update GB.
      </p>

      <h2 id="game-dl" className={h2}>
        Gaming vs. Game Downloads
      </h2>
      <p className={p}>
        Separate live play from install/update downloads so you do not double
        count.
      </p>

      <h2 id="social" className={h2}>
        How Much Data Does Social Media Use?
      </h2>
      <p className={p}>
        Autoplay video drives usage. Choose text, mixed, image, or video-heavy
        profiles.
      </p>

      <h2 id="tiktok" className={h2}>
        How Much Data Does TikTok Use?
      </h2>
      <p className={p}>
        Treat as video-heavy social unless you have app statistics to customize.
      </p>

      <h2 id="ig" className={h2}>
        How Much Data Does Instagram Use?
      </h2>
      <p className={p}>
        Stories and Reels increase usage versus static browsing.
      </p>

      <h2 id="calls" className={h2}>
        How Much Data Does a Video Call Use?
      </h2>
      <p className={p}>
        Resolution and group size matter. Audio-only is light; Full HD is heavy.
      </p>

      <h2 id="zoom" className={h2}>
        How Much Data Does Zoom Use?
      </h2>
      <p className={p}>
        Similar to other conferencing apps—use the call quality presets as
        planning estimates.
      </p>

      <h2 id="meet" className={h2}>
        How Much Data Does Google Meet Use?
      </h2>
      <p className={p}>
        Same approach: pick a quality profile or custom GB/hour.
      </p>

      <h2 id="email" className={h2}>
        Email Data Usage
      </h2>
      <p className={p}>
        De = Ne × (Se + Pa×Sa) × N, converted to GB. Attachments dominate.
      </p>

      <h2 id="smart" className={h2}>
        Smart Home Device Data Usage
      </h2>
      <p className={p}>
        Dh = Nd × Rh × Hh × N. Cameras differ sharply from plugs and sensors.
      </p>

      <h2 id="browse" className={h2}>
        Web Browsing Data Usage
      </h2>
      <p className={p}>Db = Rb × Hb × N for browsing hours.</p>

      <h2 id="dl" className={h2}>
        Download Size and Bandwidth
      </h2>
      <p className={p}>
        Dd = count × size (converted to GB). Bandwidth (speed) affects time, not
        total bytes.
      </p>

      <h2 id="mobile-wifi" className={h2}>
        Mobile Data vs. Wi-Fi Usage
      </h2>
      <p className={p}>
        Same activities consume similar bytes; the network that carries them
        determines which allowance is charged.
      </p>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Data Usage
      </h2>
      <p className={p}>
        Sum all activity GB for the configured month length, then derive daily =
        monthly / days.
      </p>

      <h2 id="cost" className={h2}>
        How to Estimate Internet Costs
      </h2>
      <p className={p}>
        Fixed: base + overage×rate. Pay-as-you-go: GB × price/GB. Currency is
        denomination-only.
      </p>

      <h2 id="plan" className={h2}>
        How to Choose an Internet Data Plan
      </h2>
      <p className={p}>
        Compare estimated monthly GB to allowance, leave headroom for updates,
        and read throttling fine print on “unlimited” plans.
      </p>

      <h2 id="reduce-mobile" className={h2}>
        How to Reduce Mobile Data Usage
      </h2>
      <p className={p}>
        Lower stream quality, restrict background data, and postpone large
        downloads to Wi-Fi.
      </p>

      <h2 id="reduce-stream" className={h2}>
        How to Reduce Streaming Data Usage
      </h2>
      <p className={p}>
        Cap resolution, disable autoplay, and download on Wi-Fi for offline
        playback when available.
      </p>

      <h2 id="household" className={h2}>
        How to Track Household Internet Usage
      </h2>
      <p className={p}>
        Sum per-person activities or add extra device GB—avoid double counting
        the same stream twice.
      </p>

      <h2 id="overage" className={h2}>
        How to Avoid Internet Data Overage Charges
      </h2>
      <p className={p}>
        Model utilization early, schedule big downloads carefully, and raise
        allowance before peak seasons.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        See{' '}
        <Link
          href="/tools/appliance-wattage-calculator"
          className="text-primary underline"
        >
          Appliance Wattage Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/tesla-charging-cost-calculator"
          className="text-primary underline"
        >
          Tesla Charging Cost Calculator
        </Link>
        , and{' '}
        <Link href="/tools/fuel-cost-calculator" className="text-primary underline">
          Fuel Cost Calculator
        </Link>{' '}
        for other usage-and-cost planners. Live related links also come from the
        catalog when available.
      </p>

      <h2 id="du-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DATA_USAGE_FAQS]} />
      </div>
    </article>
  );
}
