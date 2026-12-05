import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-fuel-consumption', label: 'What is fuel consumption?' },
  {
    id: 'how-to-calculate',
    label: 'How to calculate the fuel consumption of a vehicle',
  },
  {
    id: 'how-to-use',
    label: 'How to use this fuel consumption calculator',
  },
  { id: 'related-calculators', label: 'Other related calculators' },
  { id: 'fuel-consumption-faq', label: 'FAQs' },
];

export const FC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate fuel cost per mile?',
    answer:
      'Cost per mile = (price per US gallon) ÷ (US mpg). Example: $3.50/gal ÷ 31.36 mpg ≈ $0.112 per mile. With Imperial units, use price per Imperial gallon ÷ Imperial mpg.',
  },
  {
    question: 'How do I calculate fuel consumption per 100 km?',
    answer:
      'L/100 km = (fuel in liters ÷ distance in km) × 100. Example: 75 L over 1,000 km → 7.5 L/100 km.',
  },
  {
    question: 'What is considered good fuel consumption?',
    answer:
      'It depends on vehicle class. Many modern compact cars land near 5–7 L/100 km on mixed cycles; larger SUVs and trucks are higher. Compare against the maker’s labeled figures for your model.',
  },
  {
    question: 'Is higher MPG better?',
    answer:
      'Yes. Higher miles per gallon means more distance per gallon of fuel.',
  },
  {
    question: 'Is lower L/100 km better?',
    answer:
      'Yes. Lower liters per 100 kilometers means less fuel for the same distance.',
  },
  {
    question: 'What is the difference between US MPG and Imperial MPG?',
    answer:
      'They use different gallon sizes. 1 US gallon ≈ 3.785 L; 1 Imperial gallon ≈ 4.546 L. The same L/100 km therefore maps to different MPG numbers (≈235.21÷L/100km US vs ≈282.48÷L/100km Imperial).',
  },
  {
    question: 'How do I convert km/L to MPG?',
    answer:
      'Convert km/L to L/100 km (100÷km/L), then US mpg ≈ 235.214583÷L/100 km (or Imperial ≈ 282.480936÷L/100 km). This calculator does that automatically.',
  },
  {
    question: 'How do I calculate fuel needed for a trip?',
    answer:
      'Fuel (L) = distance (km) × L/100 km ÷ 100. Expand Trip cost after you have a consumption rate and distance.',
  },
  {
    question: 'How can I calculate trip fuel cost?',
    answer:
      'Normalize price to per liter, multiply by liters required. Price/L = price per US gal ÷ 3.785411784 (or ÷ 4.54609 for Imperial).',
  },
  {
    question: 'Why does fuel consumption change with driving conditions?',
    answer:
      'Speed, traffic, hills, load, temperature, tire pressure, and aggressive acceleration all change real-world use versus a steady lab cycle.',
  },
];
