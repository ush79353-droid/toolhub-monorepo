import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateCsEdpi,
  calculateFortniteEdpi,
  calculateValorantEdpi,
  formatEdpiResult,
} from './calculation';
import { EDPI_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function EdpiGuideArticle() {
  const cs = formatEdpiResult(calculateCsEdpi(800, 1.5));
  const fn = formatEdpiResult(calculateFortniteEdpi(800, 10));
  const val = formatEdpiResult(calculateValorantEdpi(800, 0.4));
  const sameA = formatEdpiResult(calculateValorantEdpi(800, 0.5));
  const sameB = formatEdpiResult(calculateValorantEdpi(1600, 0.25));
  const how = formatEdpiResult(calculateValorantEdpi(800, 0.8));

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The eDPI Calculator multiplies mouse DPI by in-game sensitivity to
          produce effective dots per inch—helping gamers compare sensitivity
          setups and keep aim feel consistent when changing hardware DPI or
          in-game sliders within the same game scale.
        </p>
      </section>

      <section id="edpi-dpi" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is DPI? What is sensitivity?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">DPI</strong> (dots per inch)
          describes how many counts a mouse reports for each inch of physical
          movement at its configured DPI. Higher DPI means more counts for the
          same hand movement.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">In-game sensitivity</strong> scales
          how strongly the game turns the camera or cursor for each mouse
          count. Games use different scales—percentages, decimals, or large
          multipliers—so the same DPI rarely feels identical across titles.
        </p>
      </section>

      <section id="edpi-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is eDPI? And how to calculate eDPI?
        </h2>
        <p className="mt-3 text-muted-foreground">
          eDPI means effective dots per inch. It combines hardware DPI and
          software sensitivity into one number for comparisons within a game.
        </p>
        <div className={formulaBox}>
          <p className="font-medium">eDPI = DPI × Sensitivity</p>
          <p>
            Percentage-based (e.g. Fortnite): eDPI = DPI × (Sensitivity / 100)
          </p>
        </div>
        <div className={calloutClass}>
          <p>
            Player 1: 800 DPI × 0.5 → <strong>{sameA}</strong>
          </p>
          <p className="mt-1">
            Player 2: 1600 DPI × 0.25 → <strong>{sameB}</strong>
          </p>
          <p className="mt-2">
            Same eDPI under the same formula—but equal eDPI across different
            games does not guarantee identical physical aiming.
          </p>
        </div>
      </section>

      <section id="edpi-games" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the eDPI for CS:GO, Fortnite, or Valorant?
        </h2>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          CS:GO / CS2 eDPI
        </h3>
        <div className={formulaBox}>
          <p>eDPI = DPI × Sensitivity</p>
          <p>
            Example: 800 × 1.5 = <strong>{cs}</strong>
          </p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Fortnite eDPI
        </h3>
        <div className={formulaBox}>
          <p>eDPI = DPI × (Sensitivity / 100)</p>
          <p>
            Example: 800 × (10 / 100) = <strong>{fn}</strong>
          </p>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Valorant eDPI
        </h3>
        <div className={formulaBox}>
          <p>eDPI = DPI × Sensitivity</p>
          <p>
            Example: 800 × 0.4 = <strong>{val}</strong>
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[300px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Game</th>
                <th className="py-2 pr-3 font-semibold">Mouse DPI</th>
                <th className="py-2 pr-3 font-semibold">Sensitivity</th>
                <th className="py-2 font-semibold">eDPI</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">CS2</td>
                <td className="py-2 pr-3">800</td>
                <td className="py-2 pr-3">1.5</td>
                <td className="py-2">1200</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Fortnite</td>
                <td className="py-2 pr-3">800</td>
                <td className="py-2 pr-3">10%</td>
                <td className="py-2">80</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Valorant</td>
                <td className="py-2 pr-3">800</td>
                <td className="py-2 pr-3">0.4</td>
                <td className="py-2">320</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          These numbers use different sensitivity scales and must not be read
          as directly equivalent physical aiming sensitivity across games.
        </div>
      </section>

      <section id="edpi-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the eDPI calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the game from Mouse sensitivity type.</li>
          <li>Enter your mouse DPI.</li>
          <li>Enter your in-game sensitivity.</li>
          <li>The calculator applies the matching formula automatically.</li>
          <li>Compare setups by changing DPI or sensitivity.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Valorant example: 800 DPI × 0.8 = <strong>{how}</strong>
          </p>
          <p>
            Fortnite example: 800 DPI × 10% = <strong>{fn}</strong>
          </p>
        </div>
      </section>

      <section id="edpi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...EDPI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
