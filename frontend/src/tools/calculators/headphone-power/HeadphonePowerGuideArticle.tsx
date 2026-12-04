import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HP_FAQS } from './content';

export function HeadphonePowerGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Headphone Power Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Headphones need different amounts of electrical power depending on
          impedance, sensitivity, and how loud you listen. This calculator
          estimates required power, voltage, and current, and can compare those
          needs with optional amplifier figures you enter.
        </p>
      </section>

      <section id="impedance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is headphone impedance?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Impedance (ohms, Ω) is the headphone’s electrical load. For a given
          voltage, lower impedance draws more current and power:
        </p>
        <p className="mt-3 font-mono text-sm text-accent">P = V² / R</p>
        <p className="mt-3 text-muted-foreground">
          Impedance alone does not tell you how loud a headphone will play—you
          also need sensitivity and the source’s available voltage/current.
        </p>
      </section>

      <section id="sensitivity" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is headphone sensitivity?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sensitivity describes how much sound pressure (dB SPL) you get for a
          reference electrical drive. Common conventions:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">dB SPL / 1 mW</strong> — level at 1
            milliwatt into the headphones.
          </li>
          <li>
            <strong className="text-accent">dB SPL / 1 V</strong> — level at 1
            volt RMS across the headphones.
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Convert between them with impedance R:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          S_V = S_mW + 10·log₁₀(1000 / R)
        </p>
        <div className="mt-4 rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm text-muted-foreground">
          Do not treat the two sensitivity numbers as interchangeable without
          converting. Select the convention that matches your datasheet.
        </div>
      </section>

      <section id="how-much-power" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much power do your headphones need? Do you need a headphone amp?
        </h2>
        <p className="mt-3 text-muted-foreground">
          For sensitivity in dB SPL / 1 mW:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          P_mW = 10^((L − S) / 10)
        </p>
        <p className="mt-3 text-muted-foreground">
          For sensitivity in dB SPL / 1 V, find voltage then power:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          V = 10^((L − S_V) / 20), then P = V² / R
        </p>
        <p className="mt-3 text-muted-foreground">
          Optional headroom multiplies power by 10^(H/10) (about 2× for 3 dB).
          An amp may help when your source cannot supply the required voltage or
          power into the load—there is no universal “always need an amp” rule.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this headphone power calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter headphone impedance in ohms.</li>
          <li>Choose the sensitivity convention and enter the value.</li>
          <li>Set target loudness in dB SPL (and optional headroom).</li>
          <li>
            Optionally enter amplifier power, voltage, current, and output
            impedance.
          </li>
          <li>
            Review required drive and, if provided, amplifier sufficiency and
            damping factor.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related tools:{' '}
          <Link
            href="/tools/battery-charge-time-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Battery Charge Time
          </Link>
          ,{' '}
          <Link
            href="/tools/hours-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Hours Calculator
          </Link>
          .
        </p>
      </section>

      <section id="hp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
