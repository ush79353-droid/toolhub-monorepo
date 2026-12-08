import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateMolarity, formatMolarityValue } from './calculation';
import { MOLARITY_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-6 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const formula =
  'mt-3 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-accent sm:text-sm';
const card =
  'mt-3 rounded-xl border border-border bg-muted/15 px-4 py-3 text-sm text-accent';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

const naclExample = calculateMolarity({
  calculated: 'concentration',
  known: ['mass', 'molecularWeight', 'volume'],
  mass: 10,
  massUnit: 'g',
  molecularWeight: 58.44,
  molecularWeightUnit: 'g_per_mol',
  volume: 0.5,
  volumeUnit: 'L',
  concentrationUnit: 'M',
});

const kno3Example = calculateMolarity({
  calculated: 'mass',
  known: ['concentration', 'molecularWeight', 'volume'],
  concentration: 1,
  concentrationUnit: 'M',
  molecularWeight: 101.1,
  molecularWeightUnit: 'g_per_mol',
  volume: 2,
  volumeUnit: 'L',
  massUnit: 'g',
});

export function MolarityGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="mol-understanding" className={h2}>
        Understanding Molarity
      </h2>
      <p className={p}>
        Molarity (M), also called molar concentration, is the amount of a
        substance per unit volume of solution—typically moles of solute per
        liter (mol/L).
      </p>
      <div className={formula}>
        M = n / V
        <br />
        <span className="font-sans text-muted-foreground">
          M in mol/L, n in mol, V in L.
        </span>
      </div>

      <div className={card}>
        <p className="font-medium text-accent">Example — 2 mol NaCl in 1 L</p>
        <p className="mt-2 font-mono text-xs">
          M = 2 mol / 1 L = 2 M
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          The sodium chloride solution has a concentration of 2 M.
        </p>
      </div>

      <div className={card}>
        <p className="font-medium text-accent">
          Example — volume of 1 M HCl for 0.5 mol
        </p>
        <p className="mt-2 font-mono text-xs">
          V = n / M = 0.5 mol / 1 M = 0.5 L (500 mL)
        </p>
      </div>

      <h2 id="mol-mw" className={h2}>
        Measuring Molarity Using Molecular Weight
      </h2>
      <p className={p}>
        When moles are unknown but mass is known, convert with molecular weight
        (molar mass): n = m / MW. Substituting gives M = m / (MW × V).
      </p>
      <div className={formula}>
        n = m / MW
        <br />
        M = m / (MW × V)
      </div>
      <div className={callout}>
        Related:{' '}
        <Link
          href="/tools/molecular-weight-calculator"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Molecular Weight Calculator
        </Link>{' '}
        for formula → molar mass.
      </div>

      <div className={card}>
        <p className="font-medium text-accent">
          Example — 10 g NaCl in 0.5 L (MW 58.44 g/mol)
        </p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {naclExample.breakdown}
        </pre>
        <p className="mt-2 text-xs text-muted-foreground">
          Molarity ≈ {formatMolarityValue(naclExample.primaryValue)}{' '}
          {naclExample.primaryUnit}.
        </p>
      </div>

      <div className={card}>
        <p className="font-medium text-accent">
          Example — prepare 2 L of 1 M KNO₃ (MW ≈ 101.1 g/mol)
        </p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs">
          {kno3Example.breakdown}
        </pre>
        <p className="mt-2 text-xs text-muted-foreground">
          Mass needed ≈ {formatMolarityValue(kno3Example.primaryValue)}{' '}
          {kno3Example.primaryUnit}.
        </p>
      </div>

      <h2 id="mol-terms" className={h2}>
        Disambiguation of Terminology
      </h2>
      <h3 className={h3}>Molarity / molar concentration</h3>
      <p className={p}>
        Moles of solute per liter of solution. “Molar concentration” is another
        name for molarity.
      </p>
      <h3 className={h3}>Mole, solute, solvent, solution</h3>
      <p className={p}>
        One mole contains about 6.02214076 × 10²³ entities. The solvent is the
        majority component (often water); the solute dissolves in it; the
        solution is the homogeneous mixture.
      </p>
      <h3 className={h3}>Molar mass vs molecular weight vs molecular mass</h3>
      <p className={p}>
        Molar mass is mass per mole (g/mol). Molecular weight often means
        relative molecular mass (dimensionless). Molecular mass is the mass of
        one molecule (u or Da). Numerically they match for the same formula, but
        they are not identical physical quantities.
      </p>

      <h2 id="mol-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MOLARITY_FAQS]} />
      </div>
    </article>
  );
}
