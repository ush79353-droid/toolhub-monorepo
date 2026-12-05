import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateWhiteChristmasProbability } from './calculation';
import { resolveStationCounts, stationById } from './catalog';
import { WHITE_CHRISTMAS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const msp = stationById('minneapolis-st-paul')!;
const mspCounts = resolveStationCounts(msp)!;
const mspPct = calculateWhiteChristmasProbability(
  mspCounts.qualifying,
  mspCounts.valid
)!;

const exampleStations = [
  'minneapolis-st-paul',
  'duluth-airport',
  'international-falls',
  'rochester-mn',
  'st-cloud',
  'bemidji',
] as const;

export function WhiteChristmasGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The White Christmas Calculator estimates how often a place has had
          snow on the ground on December 25 using published observation counts,
          or lets you test whether your own measured depth meets a chosen
          threshold. Results are historical frequencies or condition checks—
          not live Christmas Day forecasts.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/snowman-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Snowman Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/rain-to-snow-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rain to Snow Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/rainfall-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rainfall Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/christmas-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/christmas-tree-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Tree Calculator
          </Link>
          .
        </div>
      </section>

      <section id="wc-learning" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Learning about White Christmas
        </h2>
        <p className="mt-3 text-muted-foreground">
          A &quot;White Christmas&quot; usually means snow is present on
          Christmas Day—often defined as a minimum snow depth on the ground
          (for example ≥1 inch in many U.S. climate summaries), not necessarily
          flakes falling during the holiday itself. Cultural images of snowy
          holidays come from northern winter climates and seasonal media; the
          meteorological definition is local and official.
        </p>
        <p className="mt-3 text-muted-foreground">
          Location matters because snow cover depends on temperature,
          elevation, moisture, and how long snow survives. Historical snowfall
          and snow-depth records show how often past Decembers met a threshold;
          they do not promise the next Christmas will match that rate.
        </p>
        <div className={calloutClass}>
          <strong>Snowfall vs snow on the ground:</strong> Snowfall is new snow
          over a period. Snow depth is what remains on the ground at measurement
          time. A White Christmas under a depth definition can happen with old
          snow and little or no fresh fall on Dec 25.
        </div>
      </section>

      <section id="wc-city" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Will it snow in my city?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Geography shapes Christmas snow chances: higher latitudes and
          continental interiors tend to stay colder; coastal climates moderate
          extremes; mountains often hold snow longer than nearby valleys.
          Historical winter temperatures and snowfall patterns set the
          baseline, but year-to-year weather still varies widely.
        </p>
        <p className="mt-3 text-muted-foreground">
          Some northern and elevated cities show high historical frequencies of
          snow on the ground at Christmas; many temperate and southern cities
          rarely meet even a modest depth threshold. This tool only reports
          stations with cited records or user-supplied counts—it does not invent
          probabilities for cities without data.
        </p>
        <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-gradient-to-b from-sky-100 to-slate-100 p-4">
          <svg
            viewBox="0 0 320 160"
            className="mx-auto h-auto w-full max-w-md text-sky-800"
            role="img"
            aria-label="Schematic: colder high-latitude and elevated regions more often hold Christmas snow cover than mild coastal lowlands"
          >
            <rect width="320" height="160" fill="#e0f2fe" />
            <path
              d="M0 110 Q80 70 160 95 T320 80 L320 160 L0 160 Z"
              fill="#94a3b8"
              opacity="0.45"
            />
            <path
              d="M40 100 L70 40 L100 100 Z"
              fill="#64748b"
              opacity="0.7"
            />
            <circle cx="250" cy="50" r="18" fill="#fef9c3" opacity="0.9" />
            <text x="16" y="28" fontSize="11" fill="#0c4a6e">
              Higher latitude / elevation → colder
            </text>
            <text x="16" y="148" fontSize="11" fill="#0c4a6e">
              Mild coasts / lowlands → less persistent snow
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Illustrative geography only—not a forecast map.
          </figcaption>
        </figure>
      </section>

      <section id="wc-stats" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          White Christmas statistics
        </h2>
        <p className="mt-3 text-muted-foreground">
          Climate offices publish frequencies of snow cover on December 25 for
          selected stations and periods. Regional differences are large: one
          state can span nearly guaranteed snow cover inland and much lower
          odds near warmer lakeshores. Observation length matters—short records
          are noisier.
        </p>
        <p className="mt-3 text-muted-foreground">
          This calculator computes probability as qualifying ÷ valid × 100,
          using only years with usable observations. Missing years are omitted.
          When a source publishes a percentage without listing qualifying
          counts, the UI may reconstruct qualifying ≈ round(valid × pct / 100)
          and disclose that step.
        </p>
      </section>

      <section id="wc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          White Christmas calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Historical or Custom mode.</li>
          <li>Select a catalog station or enter your own qualifying/valid counts.</li>
          <li>Set the snow-depth threshold (e.g., ≥1 in or ≥2.5 cm).</li>
          <li>Review valid observations and qualifying Christmas mornings.</li>
          <li>Read the historical frequency (or custom qualification).</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-medium">Worked example</p>
          <p>
            Twin Cities snow-depth narrative: 87 qualifying of 124 valid Dec 25
            mornings (1899–2024; brown Christmases = 37).
          </p>
          <p className="font-mono text-xs">
            P = (87 ÷ 124) × 100 ≈ {mspPct.toFixed(1)}%
          </p>
          <p>
            That figure is historical frequency under a ≥1 inch on-ground idea—
            not a forecast for next Christmas.
          </p>
        </div>
      </section>

      <section id="wc-regions" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          White Christmas in different locations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Colder northern and continental regions often show higher snow-cover
          frequencies; mountains can outperform nearby lowlands; temperate and
          southern coastal cities more often see brown Christmases. Even within
          one region, stations differ—never assume every city shares one
          probability.
        </p>
      </section>

      <section id="wc-minneapolis" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          White Christmas in Minneapolis
        </h2>
        <p className="mt-3 text-muted-foreground">
          Minneapolis–St. Paul sits in a cold continental climate with frequent
          December snow cover. Minnesota DNR / State Climatology materials
          summarize Twin Cities Christmas snow depth: of 124 years (1899–2024),
          37 were brown (0 or trace), so 87 mornings had measurable snow on the
          ground. A companion station table also lists about 71% for MSP over a
          published multi-decade set—always check which period and threshold a
          table uses.
        </p>
        <p className="mt-3 text-muted-foreground">
          Typical Decembers bring freezing temperatures and snow chances, but
          thaws and rain-on-snow events still produce occasional brown holidays.
          Association with snowy Christmases reflects the long-run record, not
          every single year.
        </p>
        <div className={calloutClass}>
          Source:{' '}
          <a
            href={msp.sourceUrl}
            className="font-medium text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Minnesota DNR White Christmas page
          </a>
          . Counts: {mspCounts.qualifying}/{mspCounts.valid} (
          {mspPct.toFixed(1)}%).
        </div>
      </section>

      <section id="wc-winter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          White Christmas: winter conditions
        </h2>
        <p className="mt-3 text-muted-foreground">
          Snowfall adds new snow; accumulation and settling change depth; snow
          cover describes how much of the surface is white. Freezing
          temperatures help preserve cover; warm spells melt it. Weather
          patterns (cold air masses, lake-effect bands, atmospheric rivers)
          swing outcomes year to year.
        </p>
        <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-sky-50 p-4">
          <svg
            viewBox="0 0 280 100"
            className="mx-auto h-auto w-full max-w-sm"
            role="img"
            aria-label="Diagram contrasting fresh snowfall versus snow depth on the ground"
          >
            <rect x="20" y="55" width="100" height="28" rx="4" fill="#bae6fd" />
            <text x="30" y="48" fontSize="11" fill="#0c4a6e">
              Fresh snowfall
            </text>
            <text x="28" y="73" fontSize="10" fill="#0369a1">
              New snow today
            </text>
            <rect x="160" y="40" width="100" height="43" rx="4" fill="#7dd3fc" />
            <text x="168" y="33" fontSize="11" fill="#0c4a6e">
              Snow depth
            </text>
            <text x="168" y="58" fontSize="10" fill="#0369a1">
              On ground now
            </text>
            <text x="168" y="72" fontSize="10" fill="#0369a1">
              (old + new)
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Depth definitions use snow on the ground; fresh fall is optional.
          </figcaption>
        </figure>
      </section>

      <section id="wc-highlights" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Christmas weather and historical highlights
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example Minnesota stations from the MN DNR White Christmas
          probabilities table (≥1 inch on ground). Where the table lists a
          percentage without an explicit qualifying count, qualifying years are
          reconstructed as round(valid × published% / 100) and noted in the
          calculator.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[32rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Location</th>
                <th className={th}>Historical period</th>
                <th className={th}>Qualifying / valid</th>
                <th className={th}>Probability</th>
              </tr>
            </thead>
            <tbody>
              {exampleStations.map((id) => {
                const s = stationById(id)!;
                const r = resolveStationCounts(s)!;
                const pct = calculateWhiteChristmasProbability(
                  r.qualifying,
                  r.valid
                )!;
                return (
                  <tr key={id}>
                    <td className={td}>{s.city}</td>
                    <td className={td}>{s.periodLabel}</td>
                    <td className={td}>
                      {r.qualifying} / {r.valid}
                      {r.reconstructionNote ? ' *' : ''}
                    </td>
                    <td className={td}>{pct.toFixed(1)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          * Reconstructed from published percentage × years of record. Source:{' '}
          <a
            href="https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html"
            className="text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            MN DNR
          </a>
          . Cities without cited records are omitted rather than invented.
        </p>
      </section>

      <section id="wc-igloo" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Can you build an igloo?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An igloo is a shelter built from blocks of compacted snow. Snow
          traps air and can insulate surprisingly well when dense enough to cut
          into blocks. Soft powder will not hold shape; wind-packed or
          carefully compressed snow works better. Building requires suitable
          depth, density, and cold conditions—not merely a White Christmas
          label.
        </p>
        <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-slate-50 p-4">
          <svg
            viewBox="0 0 200 120"
            className="mx-auto h-auto w-40"
            role="img"
            aria-label="Simple igloo silhouette"
          >
            <path
              d="M30 100 Q30 30 100 30 Q170 30 170 100 Z"
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="2"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="22"
              ry="14"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="2"
            />
          </svg>
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Educational illustration—seek local safety guidance before building.
          </figcaption>
        </figure>
        <div className={calloutClass}>
          Want volume and mass estimates for packed snow spheres? Try the{' '}
          <Link
            href="/tools/snowman-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Snowman Calculator
          </Link>
          .
        </div>
      </section>

      <section id="wc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WHITE_CHRISTMAS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
