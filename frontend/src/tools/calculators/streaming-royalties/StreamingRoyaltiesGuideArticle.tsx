import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SR_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';

export function StreamingRoyaltiesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Music streaming services such as Spotify, Apple Music, TIDAL, YouTube
          Music, Amazon Music, and Deezer pay rights holders from subscription and
          advertising pools. This calculator estimates royalties from listening
          time using an average track length and an illustrative per-stream rate
          for the selected platform.
        </p>
        <div className={warnClass}>
          Estimates are not guaranteed artist earnings. Country, plan type,
          ownership splits, and distributor contracts can change what anyone
          actually receives.
        </div>
      </section>

      <section id="sr-linear" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Are streaming royalties really linear?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In a simplified model, more listening produces more streams, and more
          streams produce more estimated revenue when multiplied by a constant
          per-stream rate. Average song duration links listening minutes to stream
          counts. Real platforms allocate pools by market and plan mix, so
          accounting is not perfectly linear for every artist or every play.
        </p>
        <div className={calloutClass}>
          Treat the calculator as a linear estimate for education—not a ledger of
          actual royalty statements.
        </div>
      </section>

      <section id="sr-distribution" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Royalty distribution
        </h2>
        <p className="mt-3 text-muted-foreground">
          Platforms collect subscription and ad revenue, then share with labels,
          publishers, distributors, and other rights holders according to
          contracts. Independent artists may receive a larger share of what
          reaches their distributor, but still not the full gross “per stream”
          figure often quoted online.
        </p>
      </section>

      <section id="sr-platforms" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Streaming platform comparison
        </h2>
        <p className="mt-3 text-muted-foreground">
          Effective payouts can differ across Spotify, Apple Music, TIDAL, and
          others because of subscription pricing, ad-supported tiers, licensing
          deals, and territory mix. This tool uses separate illustrative rates
          per platform so comparisons stay relative—not official.
        </p>
      </section>

      <section id="sr-streams" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Listening time and stream count
        </h2>
        <div className={formulaBox}>
          <p>
            Hours = input hours, or days × 24
          </p>
          <p>Minutes = hours × 60</p>
          <p>
            Average song duration D = 226.93 ÷ 60 minutes
          </p>
          <p>
            <strong>EstimatedStreams = ListeningMinutes ÷ D</strong>
          </p>
          <p>
            <strong>Royalties ≈ Streams × USD per stream</strong> (then FX if
            needed)
          </p>
        </div>
      </section>

      <section id="sr-revenue" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Estimating artist revenue
        </h2>
        <p className="mt-3 text-muted-foreground">
          Gross streaming revenue, rights-holder allocations, distributor fees,
          and label deductions are different layers. The number shown here is an
          estimated gross royalty amount for the modeled listening—not a promise
          of net artist income.
        </p>
      </section>

      <section id="sr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
