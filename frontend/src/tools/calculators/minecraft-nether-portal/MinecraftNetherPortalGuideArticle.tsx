import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  convertNetherToOverworld,
  convertOverworldToNether,
} from './calculation';
import { NP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const exOw = convertOverworldToNether(800, 70, -400);
const exNe = convertNetherToOverworld(100, 70, -50);

export function MinecraftNetherPortalGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Nether portals connect the Overworld and Nether. Horizontally, one
          Nether block matches eight Overworld blocks—so converting X/Z helps
          place paired portals for fast travel. This calculator applies that
          8:1 map and notes that linking still depends on nearby portals and
          game search rules.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/minecraft-stack-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft Stack Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/minecraft-end-portal-finder"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft End Portal Finder
          </Link>
          {' · '}
          <Link
            href="/tools/minecraft-circle-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft Circle Generator
          </Link>
          .
        </div>
      </section>

      <section id="np-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Nether portal calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Coordinates or Blocks.</li>
          <li>Choose Overworld→Nether or Nether→Overworld.</li>
          <li>Enter X, Y, Z (or a horizontal distance).</li>
          <li>Review the destination values.</li>
          <li>Build near those coords and test the link in-game.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: Overworld (800, 70, −400) → Nether ({exOw.x}, {exOw.y},{' '}
          {exOw.z}).
        </p>
      </section>

      <section id="np-make" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to make a Nether portal in Minecraft
        </h2>
        <p className="mt-3 text-muted-foreground">
          Build an obsidian frame with at least a 2×3 inner opening, then light
          the interior with flint and steel (or another valid fire source).
          Place portals where you want travel hubs—base, farms, distant bases.
        </p>
      </section>

      <section id="np-obsidian" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many blocks of obsidian to make a Nether portal?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A minimum frame uses <strong className="text-accent">10</strong>{' '}
          obsidian without corners, or{' '}
          <strong className="text-accent">14</strong> with all four corners.
          Larger portals need more blocks.
        </p>
      </section>

      <section id="np-lava" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to make a Nether portal with lava?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Form obsidian by contacting lava with water (or casting water onto
          lava source/flow per normal survival techniques), shape the frame,
          then ignite the opening. Work carefully near open lava; mistaken
          water placement can turn lava into cobblestone instead of obsidian.
        </p>
      </section>

      <section id="np-link" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I link Nether portals in Minecraft?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert coordinates, build near the ideal spot in the other
          dimension, and avoid other portals inside the search range. If you
          exit at the wrong portal, compare distances to existing portals and
          adjust placement or remove conflicts. Y still matters for which
          portal Minecraft prefers.
        </p>
      </section>

      <section id="np-making" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Making of the Nether portal calculator
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">Nether X = ⌊Overworld X ÷ 8⌋</p>
          <p className="font-medium">Nether Z = ⌊Overworld Z ÷ 8⌋</p>
          <p className="font-medium">Overworld X = Nether X × 8</p>
          <p className="font-medium">Overworld Z = Nether Z × 8</p>
          <p>Y is copied, not multiplied. Floor is toward −∞.</p>
          <p>
            Check: Nether (100, 70, −50) → Overworld ({exNe.x}, {exNe.y},{' '}
            {exNe.z}).
          </p>
        </div>
      </section>

      <section id="np-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...NP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
