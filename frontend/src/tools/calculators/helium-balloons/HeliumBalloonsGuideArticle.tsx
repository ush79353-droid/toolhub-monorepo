import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HELIUM_BALLOONS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function HeliumBalloonsGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Helium Balloons Calculator?
      </h2>
      <p className={p}>
        An educational Omega Calculators tool that estimates how much mass a
        helium (or other lifting-gas) balloon can support, how much gas volume
        it holds, and how many identical balloons you would need for a payload
        under Archimedes’ buoyancy. It is not a flight-operations or
        person-lifting manual.
      </p>

      <h2 id="why-float" className={h2}>
        Why Do Helium Balloons Float?
      </h2>
      <p className={p}>
        The balloon displaces air. If the combined mass of the lifting gas and
        materials is less than the mass of that displaced air, the net force is
        upward and the balloon can float or lift a small payload.
      </p>

      <h2 id="buoyancy" className={h2}>
        What Is Buoyancy?
      </h2>
      <p className={p}>
        Buoyancy is the upward force from surrounding fluid pressure. In air, it
        equals the weight of the displaced air: F_b = ρ_air · V · g.
      </p>

      <h2 id="archimedes" className={h2}>
        How Does Archimedes&apos; Principle Work?
      </h2>
      <p className={p}>
        Archimedes’ principle states that the buoyant force equals the weight of
        the fluid displaced. For balloons we convert that force into an
        equivalent lifting mass for easier comparison with payload kilograms.
      </p>

      <h2 id="density" className={h2}>
        Helium vs Air Density
      </h2>
      <p className={p}>
        At our reference conditions (~15 °C, 101.325 kPa), dry air is about
        1.225 kg/m³ and helium about 0.169 kg/m³. The difference (~1.056 kg/m³)
        times volume is the gross lifting mass before materials.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Weight Can a Helium Balloon Lift?
      </h2>
      <p className={p}>
        Net lift ≈ (ρ_air − ρ_gas)·V − m_envelope − m_attachments. Example: a 1 m
        sphere holds ≈0.524 m³; gross helium lift ≈0.553 kg; with a 50 g
        envelope, net ≈0.503 kg.
      </p>

      <h2 id="lift-1kg" className={h2}>
        How Many Helium Balloons Are Needed to Lift 1 kg?
      </h2>
      <p className={p}>
        N = ceil(1 / net_lift_per_balloon). If each balloon nets 10 g, you need
        100 balloons to balance 1 kg. Add a lift margin if you want excess upward
        force rather than neutral buoyancy.
      </p>

      <h2 id="lift-person" className={h2}>
        How Many Balloons Would It Take to Lift a Person?
      </h2>
      <p className={p}>
        Numerically, divide body mass by net lift per balloon. Practically,
        cluster balloon or large envelope “person lifts” involve serious fall,
        aviation, and entanglement hazards. This calculator must not be treated
        as permission or a procedure for human flight.
      </p>

      <h2 id="volume" className={h2}>
        How to Calculate Balloon Volume
      </h2>
      <ul className={ul}>
        <li>Sphere from diameter</li>
        <li>Ellipsoid from three semi-axes</li>
        <li>Direct custom volume in L, cm³, m³, ft³, or US gallons</li>
      </ul>

      <h2 id="sphere-formula" className={h2}>
        Spherical Balloon Volume Formula
      </h2>
      <p className={p}>
        V = πd³/6 (or 4/3·πr³). Preset party sizes (9–36 in) are treated as
        nominal idealized spheres; real inflated shapes differ.
      </p>

      <h2 id="diameter" className={h2}>
        How Balloon Diameter Affects Lifting Capacity
      </h2>
      <p className={p}>
        Volume—and therefore gross lift—scales with diameter cubed. Doubling
        diameter multiplies volume by eight, all else equal.
      </p>

      <h2 id="envelope" className={h2}>
        How Balloon Weight Affects Net Lift
      </h2>
      <p className={p}>
        Latex, foil, valves, string, and clips all subtract from gross lift. A
        heavy envelope on a small balloon can erase all payload capacity.
      </p>

      <h2 id="gross-net" className={h2}>
        What Is Gross Lift vs Net Lift?
      </h2>
      <p className={p}>
        Gross lift is (ρ_air − ρ_gas)·V. Net lift subtracts balloon and
        attachment mass. Never confuse gross buoyant force with usable payload.
      </p>

      <h2 id="gases" className={h2}>
        Helium vs Hydrogen vs Other Gases
      </h2>
      <p className={p}>
        Hydrogen is lighter and lifts more per volume but is flammable—shown
        with an explicit warning and not recommended for casual use. Nitrogen is
        nearly as dense as air and provides little or no lift. Custom density
        lets you model other mixtures carefully.
      </p>

      <h2 id="not-float" className={h2}>
        Why Some Helium Balloons Do Not Float
      </h2>
      <p className={p}>
        Underfill, leaks, heavy decorations, or dense “lifting” gases can make
        net lift zero or negative. Temperature swings outdoors also change
        volume and density.
      </p>

      <h2 id="temperature" className={h2}>
        How Temperature Affects Helium Balloons
      </h2>
      <p className={p}>
        Colder conditions contract the gas; warmer conditions expand it (within
        envelope limits). Advanced mode can scale reference densities with an
        ideal-gas T/P approximation for education.
      </p>

      <h2 id="pressure" className={h2}>
        How Atmospheric Pressure Affects Lift
      </h2>
      <p className={p}>
        Lower pressure (higher altitude or weather systems) lowers air density
        and usually reduces lift for a fixed sealed volume until the envelope
        expands.
      </p>

      <h2 id="altitude" className={h2}>
        How Balloon Altitude May Be Estimated
      </h2>
      <p className={p}>
        A credible ceiling needs atmospheric profiles, expansion/burst diameter,
        and thermal models. We deliberately avoid inventing a single “max
        altitude” from sea-level densities. Use dedicated sounding-balloon tools
        when that is the goal.
      </p>

      <h2 id="applications" className={h2}>
        Real-World Balloon Applications
      </h2>
      <p className={p}>
        Party décor, advertising blimps, meteorological soundings, and
        scientific tethered platforms all use buoyancy—but each has its own
        engineering and regulatory constraints far beyond this estimate.
      </p>

      <h2 id="limitations" className={h2}>
        Limitations and Safety Considerations
      </h2>
      <ul className={ul}>
        <li>Idealized geometry and constant-density assumptions.</li>
        <li>No certified safety factor for human or aviation use.</li>
        <li>Hydrogen flammability warning when selected.</li>
        <li>
          Do not release large numbers of balloons where they create litter or
          wildlife hazards.
        </li>
      </ul>

      <h2 id="hb-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...HELIUM_BALLOONS_FAQS]} />
      </div>
    </article>
  );
}
