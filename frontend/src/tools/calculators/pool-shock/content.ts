import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POOL_SHOCK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Pool Shock Calculator?' },
  { id: 'what-does', label: 'What Does Pool Shock Do?' },
  { id: 'what-shocking', label: 'What Is Pool Shocking?' },
  { id: 'fc', label: 'What Is Free Chlorine?' },
  { id: 'tc', label: 'What Is Total Chlorine?' },
  { id: 'cc', label: 'What Is Combined Chlorine?' },
  { id: 'ppm', label: 'Understanding Chlorine ppm' },
  { id: 'breakpoint', label: 'What Is Breakpoint Chlorination?' },
  { id: 'calc-cc', label: 'How to Calculate Combined Chlorine' },
  { id: 'dosage', label: 'Pool Shock Dosage Formula' },
  { id: 'how-much', label: 'How Much Shock Does a Pool Need?' },
  { id: 'cal-vs-liq', label: 'Calcium Hypochlorite vs Sodium Hypochlorite' },
  { id: 'avail', label: 'How to Calculate Available Chlorine' },
  { id: 'gran-vs-liq', label: 'Granular vs Liquid Pool Shock' },
  { id: 'volume', label: 'How to Measure Pool Volume' },
  { id: 'how-to-use', label: 'How to Use the Pool Shock Calculator' },
  { id: 'cloudy', label: 'Why Pool Water Can Become Cloudy' },
  { id: 'smell', label: 'Why a Pool Can Smell Strongly of Chlorine' },
  { id: 'chloramines', label: 'How Chloramines Affect Water Quality' },
  { id: 'chemistry', label: 'Why Pool Chemistry Matters' },
  { id: 'ph', label: 'The Role of pH' },
  { id: 'cya', label: 'Cyanuric Acid and Chlorine' },
  { id: 'safety', label: 'Pool Shock Safety Precautions' },
  { id: 'estimates', label: 'Why Calculated Dosages Are Estimates' },
  { id: 'pro', label: 'When to Seek Professional Advice' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'psh-faq', label: 'Frequently Asked Questions' },
];

export const POOL_SHOCK_FAQS: readonly FAQItem[] = [
  {
    question: 'How much shock do I need for my pool?',
    answer:
      'Estimate available chlorine mass as V(L)×Δppm/1000, then divide by product strength. Example: 10,000 L × 5 ppm → 50 g available Cl; at 65% cal-hypo ≈ 76.9 g product.',
  },
  {
    question: 'What is the formula for calculating pool shock?',
    answer:
      'Available Cl (g) = volume (L) × chlorine increase (ppm) / 1000. Product mass = Cl mass / available-chlorine fraction for granular products.',
  },
  {
    question: 'What is combined chlorine?',
    answer:
      'Combined chlorine (CC) ≈ total chlorine − free chlorine. It often reflects chloramines and related combined forms.',
  },
  {
    question: 'What is free chlorine?',
    answer:
      'Free chlorine (FC/FAC) is the chlorine still available to sanitize—primarily hypochlorous acid/hypochlorite in balance with pH.',
  },
  {
    question: 'What is total chlorine?',
    answer:
      'Total chlorine (TC/TAC) is free chlorine plus combined chlorine measured by the test method.',
  },
  {
    question: 'How do I calculate combined chlorine?',
    answer:
      'CC = max(0, TC − FC). If FC exceeds TC, retest—the readings are inconsistent.',
  },
  {
    question: 'What is breakpoint chlorination?',
    answer:
      'A process of adding enough free chlorine to oxidize combined chlorine. Real demand varies; fixed multipliers are approximations.',
  },
  {
    question: 'Why is a 10-times factor sometimes used?',
    answer:
      'A common rule of thumb estimates demand ≈ 10 × combined chlorine. It is illustrative, not a guarantee.',
  },
  {
    question: 'Is the 10-times rule always accurate?',
    answer:
      'No. Contaminant load, chloramine species, and chlorine demand can change required dose substantially.',
  },
  {
    question: 'What is the difference between granular and liquid shock?',
    answer:
      'Granular cal-hypo is dosed by mass and % available Cl. Liquid sodium hypochlorite is dosed by volume using available Cl in g/L (or % with density).',
  },
  {
    question: 'How much calcium hypochlorite do I need?',
    answer:
      'Divide required available chlorine mass by the product’s available-chlorine fraction from the label.',
  },
  {
    question: 'How do I calculate a 5 ppm chlorine increase?',
    answer:
      'Available Cl (g) = liters × 5 / 1000. For 10,000 L that is 50 g of available chlorine.',
  },
  {
    question: 'Why is my pool cloudy after shocking?',
    answer:
      'Possible causes include calcium precipitation (cal-hypo), filter issues, or incomplete oxidation. Retest and follow product guidance.',
  },
  {
    question: 'Why does my pool still smell of chlorine?',
    answer:
      'Strong “chlorine” odor is often associated with combined chlorine/chloramines rather than high free chlorine alone.',
  },
  {
    question: 'Why might a shock treatment not work?',
    answer:
      'Wrong volume, weak product, high demand, poor circulation, incorrect pH, or high CYA can reduce effectiveness.',
  },
  {
    question: 'Can I use different shock products together?',
    answer:
      'Do not mix concentrated chlorine products in a container. Follow each label; incompatible mixtures can be dangerous.',
  },
  {
    question: 'Does pool volume affect chlorine dosage?',
    answer:
      'Yes—required available chlorine mass scales with volume for the same ppm increase.',
  },
  {
    question: 'How long after shocking can I swim?',
    answer:
      'There is no universal wait time. Follow the product label and local guidance after retesting free chlorine and other parameters.',
  },
  {
    question: 'What happens if too much chlorine is added?',
    answer:
      'Free chlorine can become excessively high. Stop adding product, circulate, retest, and follow label remediation guidance.',
  },
  {
    question: 'When should I consult a pool professional?',
    answer:
      'Seek help for persistent cloudiness, equipment damage, unsafe readings, or if you are unsure about chemical handling.',
  },
];
