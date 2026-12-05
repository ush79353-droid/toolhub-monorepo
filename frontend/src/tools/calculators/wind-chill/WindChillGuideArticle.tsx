import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function WindChillGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Wind chill describes how cold weather feels on exposed skin when wind
          speeds up heat loss. Actual air temperature is what a thermometer
          reads; wind chill is an apparent temperature index used for outdoor
          safety messaging. This calculator combines air temperature and wind
          speed with the recognized North American wind chill equations when
          inputs fall inside the model’s valid range.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/rain-to-snow-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Rain to Snow Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/sunbathing-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sunbathing Calculator
          </Link>
          .
        </div>
      </section>

      <section id="wc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is wind chill?</h2>
        <p className="mt-3 text-muted-foreground">
          The body loses heat to colder air. Wind strips away the thin layer of
          warmer air near the skin, increasing convective heat loss so cold air
          feels colder. Wind chill is that combined effect expressed as an
          equivalent still-air temperature for exposed skin—not a change in the
          true ambient temperature of the air or of inanimate objects.
        </p>
      </section>

      <section id="wc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate wind chill?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Measure actual air temperature.</li>
          <li>Determine wind speed (station or estimated).</li>
          <li>Convert to compatible units (°C with km/h, or °F with mph).</li>
          <li>Apply the North American wind chill equation if conditions are valid.</li>
          <li>Report the apparent temperature and compare it with air temperature.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Celsius (T in °C, V in km/h):</strong>
          </p>
          <p>WCT = 13.12 + 0.6215T − 11.37V⁰·¹⁶ + 0.3965T·V⁰·¹⁶</p>
          <p className="mt-2">
            <strong>Fahrenheit (T in °F, V in mph):</strong>
          </p>
          <p>WCT = 35.74 + 0.6215T − 35.75V⁰·¹⁶ + 0.4275T·V⁰·¹⁶</p>
          <p className="mt-2 text-xs">
            Valid when T ≤ 10 °C (50 °F) and V &gt; 4.8 km/h (3 mph). Outside
            that range this calculator does not extrapolate.
          </p>
        </div>
      </section>

      <section id="wc-sure" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How can we be sure of the result?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The equations match the standard NWS / Environment Canada wind chill
          model. Accuracy depends on good air-temperature and wind-speed
          inputs. Weather-station wind is often measured well above ground
          level and can differ from what you feel. Buildings, trees, clothing,
          shelter, humidity, and sunlight all affect personal comfort. This
          calculator does not replace official weather warnings.
        </p>
      </section>

      <section id="wc-frostbite" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frostbites — freezing of the skin
        </h2>
        <p className="mt-3 text-muted-foreground">
          Frostbite is freezing injury to skin and underlying tissue. Fingers,
          toes, ears, cheeks, and nose are especially vulnerable. Wind can
          speed heat loss from exposed areas. Warning signs include numbness,
          tingling, pale or waxy-looking skin, unusual texture, and loss of
          sensation.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Wear insulated layers; protect exposed skin.</li>
          <li>Use gloves, warm footwear, and cover ears/face.</li>
          <li>Limit prolonged outdoor time in severe cold.</li>
          <li>Seek medical care if frostbite is suspected.</li>
          <li>
            Do not rub frozen skin or apply intense direct heat.
          </li>
        </ul>
        <div className={calloutClass}>
          Wind chill values do not predict an exact time until frostbite. Treat
          them as risk context alongside official guidance.
        </div>
      </section>

      <section id="wc-hypothermia" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hypothermia — reduced body temperature
        </h2>
        <p className="mt-3 text-muted-foreground">
          Hypothermia is a dangerous drop in core body temperature. Wind, wet
          clothing, and cold environments increase heat loss. Warning signs
          include shivering, confusion, slurred speech, poor coordination,
          drowsiness, and reduced responsiveness. Hypothermia is a medical
          emergency.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Move to a warm, sheltered place when safe.</li>
          <li>Remove wet clothing; insulate the person.</li>
          <li>Warm the center of the body; seek emergency help.</li>
          <li>
            Do not give food or drink to someone who is unconscious or unable to
            swallow safely.
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          This calculator is not a diagnostic tool.
        </p>
      </section>

      <section id="wc-survive" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What can I do to survive?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Dress in multiple layers with a wind-resistant outer shell.</li>
          <li>Protect head, hands, and feet; keep clothing dry.</li>
          <li>Limit prolonged outdoor exposure; use warm shelters.</li>
          <li>Monitor weather warnings and take wind chill advisories seriously.</li>
          <li>Recognize early frostbite and hypothermia signs.</li>
          <li>Avoid unnecessary exposure during severe cold outbreaks.</li>
        </ul>
      </section>

      <section id="wc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
